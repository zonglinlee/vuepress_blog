import{_ as o,r as p,o as i,c as l,a as n,b as e,d as a,e as t}from"./app-8075437c.js";const c={},r={id:"getting-started-with-python-in-vs-code",tabindex:"-1"},d=n("a",{class:"header-anchor",href:"#getting-started-with-python-in-vs-code","aria-hidden":"true"},"#",-1),m={href:"https://code.visualstudio.com/docs/python/python-tutorial#_create-a-virtual-environment",target:"_blank",rel:"noopener noreferrer"},v=t("<ul><li><p>vscode plugins： <code>Python</code> &amp;&amp; <code>Python Debugger</code></p></li><li><p><code>Ctrl+Shift+P</code>, start typing the <code>Python: Create Environment</code></p></li><li><p><code>Ctrl+Shift+P</code>, start typing the <code>Python: Select Interpreter</code></p></li></ul>",1),u={id:"python-项目依赖文件导出",tabindex:"-1"},h=n("a",{class:"header-anchor",href:"#python-项目依赖文件导出","aria-hidden":"true"},"#",-1),b={href:"https://www.cnblogs.com/yoyo008/p/9923092.html",target:"_blank",rel:"noopener noreferrer"},y=t(`<div class="language-bash line-numbers-mode" data-ext="sh"><pre class="language-bash"><code><span class="token comment">#创建虚拟环境</span>
python3 <span class="token parameter variable">-m</span> venv myenv
<span class="token comment">#激活虚拟环境</span>
<span class="token builtin class-name">source</span> myenv/bin/activate
<span class="token comment">#安装依赖</span>
pip <span class="token function">install</span> <span class="token parameter variable">-r</span> requirements.txt <span class="token parameter variable">--proxy</span><span class="token operator">=</span><span class="token number">192.168</span>.1.5:1081
<span class="token comment">#查看已安装的包</span>
pip list
<span class="token comment">#导出依赖项</span>
pip freeze <span class="token operator">&gt;</span> requirements.txt
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`,1),k={id:"python-包管理器-pyenv-和-poetry",tabindex:"-1"},g=n("a",{class:"header-anchor",href:"#python-包管理器-pyenv-和-poetry","aria-hidden":"true"},"#",-1),_={href:"https://langchain-opentutorial.gitbook.io/langchain-opentutorial/01-basic/01-getting-started-windows#install-pyenv",target:"_blank",rel:"noopener noreferrer"},f=t(`<p>pyenv（pyenv-win for Windows）<strong>管理多套 Python 解释器本体</strong>， 支持全局、目录级、临时切换当前用哪一个 Python 版本,它本身<strong>不管理包、不管理项目依赖</strong>；它只管 “解释器是谁”,原理靠 shims 垫片拦截 <code>python</code> 命令，转发到选中版本</p><p>poetry,职责：<strong>项目依赖管理 + 虚拟环境 + 打包发布工具</strong>。</p><p>在一个已经存在的 Python 解释器之上（可以是 pyenv 提供的），创建隔离虚拟环境；维护 <code>pyproject.toml</code>（依赖声明）+ <code>poetry.lock</code>（锁定精确版本，保证环境可复现）； 解析依赖冲突、<code>poetry add</code> / <code>install</code> / <code>update</code> 安装升级包；</p><p>pyenv 常用命令</p><div class="language-bash line-numbers-mode" data-ext="sh"><pre class="language-bash"><code>pyenv <span class="token function">install</span> <span class="token parameter variable">--list</span>	<span class="token comment">#列出可安装的 Python 版本</span>
pyenv <span class="token function">install</span> <span class="token number">3.11</span>.9	<span class="token comment">#安装指定版本</span>
pyenv uninstall <span class="token number">3.11</span>.9	<span class="token comment">#删除已安装版本</span>
pyenv versions	<span class="token comment">#查看本机所有已安装版本（带 * 是当前生效）</span>
pyenv version	<span class="token comment">#显示当前生效版本</span>
pyenv global <span class="token number">3.11</span>.9	<span class="token comment">#设置全局默认 Python</span>
pyenv <span class="token builtin class-name">local</span> <span class="token number">3.11</span>.9	<span class="token comment">#当前目录（项目）版本，写入 .python-version，优先级高于 global</span>
pyenv shell <span class="token number">3.11</span>.9	<span class="token comment">#仅当前这个终端会话生效，优先级最高</span>
pyenv rehash	<span class="token comment">#更新垫片（安装新包后刷新，pyenv-win 有时不需要）</span>
pyenv <span class="token function">which</span> python	<span class="token comment">#看当前 python 实际路径</span>
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>poetry 常用命令</p><div class="language-bash line-numbers-mode" data-ext="sh"><pre class="language-bash"><code>
poetry init          <span class="token comment"># 交互式新建 pyproject.toml</span>
poetry new myproj    <span class="token comment"># 直接新建项目目录结构</span>

poetry <span class="token function">env</span> info                  <span class="token comment"># 查看当前绑定环境、路径、版本（你经常用）</span>
poetry <span class="token function">env</span> list                  <span class="token comment"># 列出该项目所有虚拟环境</span>
poetry <span class="token function">env</span> use <span class="token number">3.11</span>              <span class="token comment"># 绑定一个 Python 解释器给项目</span>
poetry <span class="token function">env</span> remove <span class="token operator">&lt;</span>环境名<span class="token operator">&gt;</span>       <span class="token comment"># 删除项目虚拟环境</span>
poetry <span class="token function">env</span> activate              <span class="token comment"># 新版输出激活脚本；PowerShell：Invoke-Expression (poetry env activate)</span>
<span class="token comment"># 手动激活（in-project 为 true 时）</span>
.<span class="token punctuation">\\</span>.venv<span class="token punctuation">\\</span>Scripts<span class="token punctuation">\\</span>Activate.ps1

poetry <span class="token function">add</span> jupyterlab            <span class="token comment"># 添加主依赖，自动写入 pyproject.toml + 解析</span>
poetry <span class="token function">add</span> <span class="token parameter variable">--group</span> dev ipykernel <span class="token comment"># 开发依赖</span>
poetry remove jupyterlab         <span class="token comment"># 移除包</span>
poetry <span class="token function">install</span>                   <span class="token comment"># 按 poetry.lock 安装锁定版本；lock 不存在则解析生成</span>
poetry update                    <span class="token comment"># 在版本约束范围内升级依赖、重写 lock</span>
poetry show                      <span class="token comment"># 查看已安装包列表</span>
poetry show <span class="token parameter variable">--tree</span>               <span class="token comment"># 依赖树</span>

poetry run python xxx.py         <span class="token comment"># 在项目虚拟环境里执行命令（推荐）</span>
poetry run jupyter lab           <span class="token comment"># 启动 jupyterlab</span>
poetry config <span class="token parameter variable">--list</span>             <span class="token comment"># 查看全部配置</span>
poetry config virtualenvs.in-project <span class="token boolean">true</span>  <span class="token comment"># 虚拟环境放在项目内 .venv</span>
poetry <span class="token builtin class-name">source</span> <span class="token function">add</span> tsinghua https://pypi.tuna.tsinghua.edu.cn/simple <span class="token comment"># 添加镜像源</span>
poetry <span class="token builtin class-name">source</span> show
poetry self update               <span class="token comment"># 更新 poetry 本身</span>
</code></pre><div class="line-numbers" aria-hidden="true"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`,7);function x(w,P){const s=p("ExternalLinkIcon");return i(),l("div",null,[n("h2",r,[d,e(),n("a",m,[e("Getting Started with Python in VS Code "),a(s)])]),v,n("h2",u,[h,e(),n("a",b,[e("python 项目依赖文件导出"),a(s)])]),y,n("h2",k,[g,e(),n("a",_,[e("python 包管理器 pyenv 和 poetry"),a(s)])]),f])}const S=o(c,[["render",x],["__file","/home/runner/work/vuepress_blog/vuepress_blog/docs/.vuepress/.temp/pages/python/starter.html.vue"]]);export{S as default};
