---
title: java class loader
---

## 一、核心原理

Java 类加载是**双亲委派模型**：

1. 类加载请求先交给父加载器，父加载器无法加载才由当前加载器加载
2. 所有自定义类加载器，直接或间接继承 `ClassLoader`
3. 核心要重写的方法：
    - `findClass(String name)`：**推荐重写**，双亲委派模型下，父加载失败后才调用这个方法，用来**读取字节码并生成 Class 对象**
    - `loadClass(String name)`：不建议直接重写，会破坏双亲委派；除非你要**打破双亲委派**（如热部署、插件化）
    - `defineClass(byte[] b, int off, int len)`：native 方法，把字节数组转为 `Class<?>`

>
> 注意：`defineClass` 是 protected，不能直接外部调用，只能在 ClassLoader 子类内部调用。

### 类全限定名

`com.demo.Hello` → 对应文件 `com/demo/Hello.class`

## 二、最简自定义 ClassLoader（遵守双亲委派）

场景：从本地文件读取 class 字节码，不使用系统类路径加载。

```java
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;

/**
 * 自定义类加载器：从本地磁盘读取 .class 文件
 */
public class MyClassLoader extends ClassLoader {

    // class 文件存放根目录
    private final String classPath;

    public MyClassLoader(String classPath) {
        super(ClassLoader.getSystemClassLoader()); // 指定父加载器为系统类加载器
        this.classPath = classPath;
    }

    /**
     * 核心：父加载器加载失败后，进入 findClass，自己读取字节码
     */
    @Override
    protected Class<?> findClass(String name) throws ClassNotFoundException {
        byte[] classBytes;
        try {
            classBytes = loadClassBytes(name);
        } catch (IOException e) {
            throw new ClassNotFoundException("类加载失败：" + name, e);
        }
        // 将字节数组转为Class对象
        return defineClass(name, classBytes, 0, classBytes.length);
    }

    /**
     * 根据类名，读取磁盘上的 class 文件，返回字节数组
     */
    private byte[] loadClassBytes(String className) throws IOException {
        // 把包名替换成文件路径
        String path = className.replace(".", File.separator) + ".class";
        File classFile = new File(classPath, path);

        try (FileInputStream fis = new FileInputStream(classFile);
             ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
            byte[] buffer = new byte[1024];
            int len;
            while ((len = fis.read(buffer)) != -1) {
                bos.write(buffer, 0, len);
            }
            return bos.toByteArray();
        }
    }

    // 测试入口
    public static void main(String[] args) throws Exception {
        // class文件存放目录，比如 D:/class_out/
        String path = "D:/class_out";
        MyClassLoader myClassLoader = new MyClassLoader(path);

        // 加载类
        Class<?> clazz = myClassLoader.loadClass("com.demo.Hello");
        Object obj = clazz.newInstance();
        clazz.getMethod("sayHello").invoke(obj);

        // 打印类加载器，验证
        System.out.println(obj.getClass().getClassLoader());
    }
}
```

### Hello.java（待编译的业务类）

```java
package com.demo;

public class Hello {
    public void sayHello() {
        System.out.println("Hello from MyClassLoader!");
    }
}
```

>
> 编译：`javac Hello.java`，把生成的 `com/demo/Hello.class` 放到 `D:/class_out` 下。

## 三、打破双亲委派模型（可选）

>
> ⚠️ 不推荐随便用，会带来安全风险，一般用于热更新、插件、容器。
> 原理：重写 `loadClass`，不再优先委托父加载器。

```java
@Override
public Class<?> loadClass(String name) throws ClassNotFoundException {
    // 1. 先判断这个类是否已经被当前加载器加载
    Class<?> c = findLoadedClass(name);
    if (c != null) {
        return c;
    }
    // 自定义规则：如果是我们自己的包，就自己加载，不走父加载器
    if (name.startsWith("com.demo")) {
        return findClass(name);
    }
    // 其他类，交给父加载器，保证JDK基础类由启动类加载器加载
    return super.loadClass(name);
}
```

## 四、从网络/内存读取字节码（扩展）

你也可以改造 `loadClassBytes`：

- 从 http 下载 class 字节流
- 从数据库读取二进制字节
- 内存中动态生成字节码（ASM / Javassist），直接传给 `defineClass`

示例：从内存字节数组加载（不需要文件）

```java
// 直接传入字节数组加载
public Class<?> loadFromBytes(String className, byte[] bytes) {
    return defineClass(className, bytes, 0, bytes.length);
}
```

## 五、重要知识点

1. **类唯一性：类 + 类加载器**
   同一个类名，由不同 ClassLoader 加载出来是两个完全独立的 Class，互相不兼容，类型转换会抛 `ClassCastException`。
2. **双亲委派好处**

- 安全：防止恶意替换 JDK 核心类（如 `java.lang.String`）
- 复用：避免重复加载同一个 class

3. 不能覆盖 JDK 内置类
   `java.lang.String` 这类包，双亲委派会交给**启动类加载器**，就算你自定义 class 文件也无法替换。
4. ClassLoader 生命周期
   `loadClass()` → 验证 → 准备 → 解析 → 初始化（`<clinit>`）
5. 关闭/卸载类
   只有**自定义类加载器没有任何引用**，并且它加载的类没有实例引用，才会被 GC 卸载。系统类加载器永远不会卸载。

## 六、常见坑

1. 类名写错，分隔符 `.` 和文件分隔符 `/` 混淆
2. class 文件路径不对，报 `ClassNotFoundException`
3. 同一个类多次加载，出现类型转换异常
4. 重写 `loadClass` 忘记调用 `findLoadedClass`，导致重复加载
5. 尝试加载 `java.*` 包下的类，JDK 会阻止

## 七、典型应用场景

- 热部署（JRebel、SpringBoot devtools）
- 插件化系统，动态加载插件 jar
- 加密 class：自定义加密，自定义 ClassLoader 解密后再 defineClass
- 代码沙箱，隔离不同模块的类
