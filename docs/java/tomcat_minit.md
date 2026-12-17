---
title: tomcat 容器以及责任链模式
---

# Tomcat 四大容器：Engine → Host → Context → Wrapper

>
> 层级关系（父子容器，从上到下）
> **Engine（引擎） > Host（虚拟主机） > Context（Web应用） > Wrapper（Servlet包装器）**

## 1. Engine（引擎）

**整个Tomcat的顶层容器，代表一个完整的Servlet引擎实例。**

- 作用：管理所有虚拟主机Host；接收Connector传递过来的请求，把请求分发给对应的Host。
- 一个Tomcat进程**只有1个Engine**。
- 对应基础阀：`StandardEngineValve`，负责根据请求域名，匹配对应的Host。

>
> 类比：Engine = 一栋大楼，大楼里面可以有多个房间（Host虚拟主机）

## 2. Host（虚拟主机，`StandardHost`）

**虚拟主机，用来配置多个域名，一台服务器部署多个网站。**

- 作用：管理多个Web应用Context；根据请求域名，找到对应的Web应用（Context）。
- 一个Engine下面可以配置**多个Host**，比如`localhost`、`www.a.com`、`www.b.com`。
- 对应基础阀：`StandardHostValve`（就是你截图里的代码）
  逻辑：拿到请求的docBase，找到对应的`StandardContext`，调用`context.invoke()`，交给下一层。

>
> 类比：Host = 大楼里独立的房间，一个房间对应一个域名站点；房间里面可以放多个Web应用。

### 示例server.xml配置

```
<Host name="localhost"  appBase="webapps" unpackWARs="true">
```

`name`：域名；`appBase`：这个Host下所有web应用存放目录（webapps文件夹）

## 3. Context（Web应用，`StandardContext`）

**代表一个独立的Web项目（一个war包/一个web应用）**

- 作用：管理这个项目里面所有Servlet、Filter、Listener、web.xml配置；
  匹配请求路径，找到对应的Servlet包装器Wrapper。
- 一个Host下面可以有**多个Context**，比如`/demo`、`/test`两个项目。
- 对应基础阀：`StandardContextValve`，匹配请求的访问路径，找到Wrapper。

>
> 类比：Context = 房间里面的一个独立项目文件夹（一个war包），一个web应用。

>
> 比如访问 `localhost:8080/test`，`/test` 就是Context的访问路径。

## 4. Wrapper（Servlet包装器，`StandardWrapper`）

**包装单个Servlet实例，代表一个Servlet。**

- 作用：管理单个Servlet的生命周期（init、service、destroy）；
  负责创建Servlet实例，调用Servlet的service()方法。
- 一个Context下，**一个Servlet对应一个Wrapper**。
- 对应基础阀：`StandardWrapperValve`（非常关键）
  它的工作：
    1. 创建FilterChain过滤器链
    2. 执行所有Filter
    3. 调用Servlet的service()方法，进入doGet/doPost

>
> 类比：Wrapper = 项目里面的某一个Servlet类（TestServlet）

# 请求流转（和你线程栈完全对应）

HTTP请求进来：
Connector → Engine → `StandardEngineValve` → 匹配Host
→ Host管道 → `StandardHostValve` → 匹配Context（截图代码`context.invoke()`）
→ Context管道 → `StandardContextValve` → 匹配Wrapper
→ Wrapper管道 → `StandardWrapperValve` → FilterChain → Servlet

# 快速记忆表

| 容器 | 含义 | 数量范围 | 核心职责 | 基础阀 |
| --- | --- | --- | --- | --- |
| Engine | Tomcat引擎 | 1个Tomcat只有1个Engine | 管理全部Host，顶层入口 | StandardEngineValve |
| Host | 虚拟主机 | Engine下多个 | 按域名区分站点，管理多个web应用Context | StandardHostValve |
| Context | Web应用(war包) | Host下多个 | 单个web项目，管理Filter/Servlet配置 | StandardContextValve |
| Wrapper | Servlet包装器 | Context下多个 | 包装一个Servlet，管理Servlet生命周期 | StandardWrapperValve |

# 面试高频考点

1. **容器是嵌套的，每层容器都有自己独立Pipeline+Valve责任链**
2. 每层的**基础阀(BaseValve)**是当前管道最后一个阀门，不调用同管道next，而是调用子容器`invoke()`，开启子容器Pipeline。
3. 容器的职责就是**请求路由**：Engine找Host，Host找Context，Context找Wrapper，Wrapper调用Servlet。

## 容易混淆的区分

- Host：按**域名**划分网站
- Context：按**应用路径**划分web项目
- Wrapper：按**Servlet**划分，一个Servlet对应一个Wrapper



## 责任链模式（Chain of Responsibility）——结合Tomcat Pipeline/Valve讲解
**责任链模式：把多个处理器（Valve）串成一条链表；请求从链头传入，依次交给每一个处理器处理，每个处理器自己决定：是自己处理完、还是交给下一个节点继续传递。**
> 核心特点：**请求发送方和最终处理方解耦**，发送方不用关心到底是谁处理，只交给链首；处理器之间只知道自己的下一个节点，互不依赖。

## Tomcat里的实现：Pipeline + Valve
1. **Pipeline（管道）**：就是这条链的容器，持有**第一个Valve**（链头），维护整条链。
2. **Valve（阀门）**：链上**每一个处理器节点**，每个Valve都有一个`getNext()`指向下一个Valve。
3. 调用逻辑：
    ```
    请求 → ValveA.invoke() → 做完自己逻辑 → 调用next.invoke() → ValveB.invoke() → next.invoke() → ValveC ...
    ```
   每个Valve处理完自己的业务，手动调用`getNext().invoke()`把请求传给下一个阀门；**也可以不调用next，直接中断整条链（比如权限校验失败直接返回403）**。

### Tomcat内置Valve例子
- `StandardEngineValve`：Engine层阀门，把请求路由到Host
- `StandardHostValve`：Host层阀门，路由到Context(Web应用)
- `StandardContextValve`：Context阀门，路由到Wrapper(Servlet)
- `StandardWrapperValve`：最终调用Servlet的service()方法

请求流动：`EngineValve → HostValve → ContextValve → WrapperValve`

## 伪代码简化理解
```java
// Valve接口
public interface Valve{
    void invoke(Request req, Response res);
    Valve getNext();
    void setNext(Valve next);
}

// 实现类A
public class ValveA implements Valve{
    private Valve next;
    @Override
    public void invoke(Request req, Response res) {
        // 1. 先做A自己的处理（如日志、鉴权）
        System.out.println("ValveA 处理");
        // 2. 交给下一个阀门，不写这句就中断链
        if(next != null){
            next.invoke(req,res);
        }
    }
}
```
Pipeline组装链：`A.setNext(B); B.setNext(C);`
请求进来，执行A.invoke → A内部调用B.invoke → B内部调用C.invoke

## 优点（面试常问）
1. **解耦**：请求发起者不需要知道一堆处理器，只需要交给Pipeline；新增/删除Valve不需要改动其他阀门代码。
2. **灵活调整链路**：可以动态修改链上节点，增减顺序（比如新增一个日志Valve放在最前面）。
3. **可控中断**：任意节点可以不调用`next.invoke()`，直接终止请求（拦截器、权限校验非常适合）。

## 缺点
1. 如果链很长，请求要遍历所有节点，性能下降。
2. 调试麻烦，链路长的时候排错困难；容易忘记写`next.invoke()`，导致链路断掉，后续逻辑不执行。

## 和Spring拦截器、Filter对比（面试加分）
- Tomcat Valve：**责任链**，在容器内部Pipeline执行
- Servlet Filter：也是责任链模式（FilterChain），在进入Servlet之前执行
- SpringMVC Interceptor：也是责任链，DispatcherServlet内部执行

> 简单一句话记忆：**请求沿着一条节点链表一路传递，每个节点按需处理，可以放行到下一个，也可以直接拦截终止**。





mini tomcat 仓库

- [Minit](https://github.com/YaleGuo/Minit)
