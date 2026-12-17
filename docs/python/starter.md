---
title: python starter
---

## [Getting Started with Python in VS Code ](https://code.visualstudio.com/docs/python/python-tutorial#_create-a-virtual-environment)

- vscode plugins： `Python` && `Python Debugger`

- `Ctrl+Shift+P`, start typing the `Python: Create Environment`
- `Ctrl+Shift+P`, start typing the `Python: Select Interpreter`


## [python 项目依赖文件导出](https://www.cnblogs.com/yoyo008/p/9923092.html)

```shell
#创建虚拟环境
python3 -m venv myenv
#激活虚拟环境
source myenv/bin/activate
#安装依赖
pip install -r requirements.txt --proxy=192.168.1.5:1081
#查看已安装的包
pip list
#导出依赖项
pip freeze > requirements.txt
```



## [python 包管理器 pyenv 和 poetry](https://langchain-opentutorial.gitbook.io/langchain-opentutorial/01-basic/01-getting-started-windows#install-pyenv)

pyenv（pyenv-win for Windows）**管理多套 Python 解释器本体**， 支持全局、目录级、临时切换当前用哪一个 Python 版本,它本身**不管理包、不管理项目依赖**；它只管 “解释器是谁”,原理靠 shims 垫片拦截 `python` 命令，转发到选中版本


poetry,职责：**项目依赖管理 + 虚拟环境 + 打包发布工具**。

在一个已经存在的 Python 解释器之上（可以是 pyenv 提供的），创建隔离虚拟环境；维护 `pyproject.toml`（依赖声明）+ `poetry.lock`（锁定精确版本，保证环境可复现）； 解析依赖冲突、`poetry add` / `install` / `update` 安装升级包；


pyenv 常用命令

```shell
pyenv install --list	#列出可安装的 Python 版本
pyenv install 3.11.9	#安装指定版本
pyenv uninstall 3.11.9	#删除已安装版本
pyenv versions	#查看本机所有已安装版本（带 * 是当前生效）
pyenv version	#显示当前生效版本
pyenv global 3.11.9	#设置全局默认 Python
pyenv local 3.11.9	#当前目录（项目）版本，写入 .python-version，优先级高于 global
pyenv shell 3.11.9	#仅当前这个终端会话生效，优先级最高
pyenv rehash	#更新垫片（安装新包后刷新，pyenv-win 有时不需要）
pyenv which python	#看当前 python 实际路径
```

poetry 常用命令
```shell

poetry init          # 交互式新建 pyproject.toml
poetry new myproj    # 直接新建项目目录结构

poetry env info                  # 查看当前绑定环境、路径、版本（你经常用）
poetry env list                  # 列出该项目所有虚拟环境
poetry env use 3.11              # 绑定一个 Python 解释器给项目
poetry env remove <环境名>       # 删除项目虚拟环境
poetry env activate              # 新版输出激活脚本；PowerShell：Invoke-Expression (poetry env activate)
# 手动激活（in-project 为 true 时）
.\.venv\Scripts\Activate.ps1

poetry add jupyterlab            # 添加主依赖，自动写入 pyproject.toml + 解析
poetry add --group dev ipykernel # 开发依赖
poetry remove jupyterlab         # 移除包
poetry install                   # 按 poetry.lock 安装锁定版本；lock 不存在则解析生成
poetry update                    # 在版本约束范围内升级依赖、重写 lock
poetry show                      # 查看已安装包列表
poetry show --tree               # 依赖树

poetry run python xxx.py         # 在项目虚拟环境里执行命令（推荐）
poetry run jupyter lab           # 启动 jupyterlab
poetry config --list             # 查看全部配置
poetry config virtualenvs.in-project true  # 虚拟环境放在项目内 .venv
poetry source add tsinghua https://pypi.tuna.tsinghua.edu.cn/simple # 添加镜像源
poetry source show
poetry self update               # 更新 poetry 本身
```
