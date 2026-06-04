# GitHub API Haskell Client# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

#### GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
-# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├──# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  ## GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.Pull# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └──# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Iss# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├──# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- J# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  -# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  -# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/G# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.h# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
-# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) -# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/Git# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) -# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/Git# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.A# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**:# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   ::# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -># GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: Command# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class Auth# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -># GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`:# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data Media# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a =# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User,# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a =# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base`# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` |# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

#### GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <-# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `Fetch# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

### GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   ::# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repo# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtml# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repo# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```h# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issue# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issue# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issue# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTP# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTPError !HttpException  -- HTTP错误
  | ParseError !Text          -- 解析错误# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTPError !HttpException  -- HTTP错误
  | ParseError !Text          -- 解析错误
  | JsonError !Text           -- JSON错误
  | UserError !Text           --# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTPError !HttpException  -- HTTP错误
  | ParseError !Text          -- 解析错误
  | JsonError !Text           -- JSON错误
  | UserError !Text           -- 用户输入错误
```

---

## 8. 项目配置与构建

#### GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTPError !HttpException  -- HTTP错误
  | ParseError !Text          -- 解析错误
  | JsonError !Text           -- JSON错误
  | UserError !Text           -- 用户输入错误
```

---

## 8. 项目配置与构建

### 8.1 Cabal配置
- **文件**: [github.cabal](file:///work# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTPError !HttpException  -- HTTP错误
  | ParseError !Text          -- 解析错误
  | JsonError !Text           -- JSON错误
  | UserError !Text           -- 用户输入错误
```

---

## 8. 项目配置与构建

### 8.1 Cabal配置
- **文件**: [github.cabal](file:///workspace/github.cabal)
- **构建标志**:
  - `openssl`: 使用OpenSSL# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTPError !HttpException  -- HTTP错误
  | ParseError !Text          -- 解析错误
  | JsonError !Text           -- JSON错误
  | UserError !Text           -- 用户输入错误
```

---

## 8. 项目配置与构建

### 8.1 Cabal配置
- **文件**: [github.cabal](file:///workspace/github.cabal)
- **构建标志**:
  - `openssl`: 使用OpenSSL而非默认的tls

### 8.2 构建命令
```bash
# 构建# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTPError !HttpException  -- HTTP错误
  | ParseError !Text          -- 解析错误
  | JsonError !Text           -- JSON错误
  | UserError !Text           -- 用户输入错误
```

---

## 8. 项目配置与构建

### 8.1 Cabal配置
- **文件**: [github.cabal](file:///workspace/github.cabal)
- **构建标志**:
  - `openssl`: 使用OpenSSL而非默认的tls

### 8.2 构建命令
```bash
# 构建项目
cabal build

# 运行测试
cabal test

# 安装
c# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTPError !HttpException  -- HTTP错误
  | ParseError !Text          -- 解析错误
  | JsonError !Text           -- JSON错误
  | UserError !Text           -- 用户输入错误
```

---

## 8. 项目配置与构建

### 8.1 Cabal配置
- **文件**: [github.cabal](file:///workspace/github.cabal)
- **构建标志**:
  - `openssl`: 使用OpenSSL而非默认的tls

### 8.2 构建命令
```bash
# 构建项目
cabal build

# 运行测试
cabal test

# 安装
cabal install
```

### 8.3 CI/CD
- 使用GitHub Actions进行持续# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTPError !HttpException  -- HTTP错误
  | ParseError !Text          -- 解析错误
  | JsonError !Text           -- JSON错误
  | UserError !Text           -- 用户输入错误
```

---

## 8. 项目配置与构建

### 8.1 Cabal配置
- **文件**: [github.cabal](file:///workspace/github.cabal)
- **构建标志**:
  - `openssl`: 使用OpenSSL而非默认的tls

### 8.2 构建命令
```bash
# 构建项目
cabal build

# 运行测试
cabal test

# 安装
cabal install
```

### 8.3 CI/CD
- 使用GitHub Actions进行持续集成
- 配置文件: [.github/workflows/haskell-ci.yml](file:///# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTPError !HttpException  -- HTTP错误
  | ParseError !Text          -- 解析错误
  | JsonError !Text           -- JSON错误
  | UserError !Text           -- 用户输入错误
```

---

## 8. 项目配置与构建

### 8.1 Cabal配置
- **文件**: [github.cabal](file:///workspace/github.cabal)
- **构建标志**:
  - `openssl`: 使用OpenSSL而非默认的tls

### 8.2 构建命令
```bash
# 构建项目
cabal build

# 运行测试
cabal test

# 安装
cabal install
```

### 8.3 CI/CD
- 使用GitHub Actions进行持续集成
- 配置文件: [.github/workflows/haskell-ci.yml](file:///workspace/.github/workflows/haskell-ci.yml)
- 测试多个GHC版本

# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTPError !HttpException  -- HTTP错误
  | ParseError !Text          -- 解析错误
  | JsonError !Text           -- JSON错误
  | UserError !Text           -- 用户输入错误
```

---

## 8. 项目配置与构建

### 8.1 Cabal配置
- **文件**: [github.cabal](file:///workspace/github.cabal)
- **构建标志**:
  - `openssl`: 使用OpenSSL而非默认的tls

### 8.2 构建命令
```bash
# 构建项目
cabal build

# 运行测试
cabal test

# 安装
cabal install
```

### 8.3 CI/CD
- 使用GitHub Actions进行持续集成
- 配置文件: [.github/workflows/haskell-ci.yml](file:///workspace/.github/workflows/haskell-ci.yml)
- 测试多个GHC版本

---

## 9. 测试策略

### 9.1 测试框架
-# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTPError !HttpException  -- HTTP错误
  | ParseError !Text          -- 解析错误
  | JsonError !Text           -- JSON错误
  | UserError !Text           -- 用户输入错误
```

---

## 8. 项目配置与构建

### 8.1 Cabal配置
- **文件**: [github.cabal](file:///workspace/github.cabal)
- **构建标志**:
  - `openssl`: 使用OpenSSL而非默认的tls

### 8.2 构建命令
```bash
# 构建项目
cabal build

# 运行测试
cabal test

# 安装
cabal install
```

### 8.3 CI/CD
- 使用GitHub Actions进行持续集成
- 配置文件: [.github/workflows/haskell-ci.yml](file:///workspace/.github/workflows/haskell-ci.yml)
- 测试多个GHC版本

---

## 9. 测试策略

### 9.1 测试框架
- 使用 **hspec** 作为测试框架
- 测试文件位于 [spec/](file# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTPError !HttpException  -- HTTP错误
  | ParseError !Text          -- 解析错误
  | JsonError !Text           -- JSON错误
  | UserError !Text           -- 用户输入错误
```

---

## 8. 项目配置与构建

### 8.1 Cabal配置
- **文件**: [github.cabal](file:///workspace/github.cabal)
- **构建标志**:
  - `openssl`: 使用OpenSSL而非默认的tls

### 8.2 构建命令
```bash
# 构建项目
cabal build

# 运行测试
cabal test

# 安装
cabal install
```

### 8.3 CI/CD
- 使用GitHub Actions进行持续集成
- 配置文件: [.github/workflows/haskell-ci.yml](file:///workspace/.github/workflows/haskell-ci.yml)
- 测试多个GHC版本

---

## 9. 测试策略

### 9.1 测试框架
- 使用 **hspec** 作为测试框架
- 测试文件位于 [spec/](file:///workspace/spec/) 目录

### 9.2 测试数据
-# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTPError !HttpException  -- HTTP错误
  | ParseError !Text          -- 解析错误
  | JsonError !Text           -- JSON错误
  | UserError !Text           -- 用户输入错误
```

---

## 8. 项目配置与构建

### 8.1 Cabal配置
- **文件**: [github.cabal](file:///workspace/github.cabal)
- **构建标志**:
  - `openssl`: 使用OpenSSL而非默认的tls

### 8.2 构建命令
```bash
# 构建项目
cabal build

# 运行测试
cabal test

# 安装
cabal install
```

### 8.3 CI/CD
- 使用GitHub Actions进行持续集成
- 配置文件: [.github/workflows/haskell-ci.yml](file:///workspace/.github/workflows/haskell-ci.yml)
- 测试多个GHC版本

---

## 9. 测试策略

### 9.1 测试框架
- 使用 **hspec** 作为测试框架
- 测试文件位于 [spec/](file:///workspace/spec/) 目录

### 9.2 测试数据
- 固定JSON响应文件位于 [fixtures/# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTPError !HttpException  -- HTTP错误
  | ParseError !Text          -- 解析错误
  | JsonError !Text           -- JSON错误
  | UserError !Text           -- 用户输入错误
```

---

## 8. 项目配置与构建

### 8.1 Cabal配置
- **文件**: [github.cabal](file:///workspace/github.cabal)
- **构建标志**:
  - `openssl`: 使用OpenSSL而非默认的tls

### 8.2 构建命令
```bash
# 构建项目
cabal build

# 运行测试
cabal test

# 安装
cabal install
```

### 8.3 CI/CD
- 使用GitHub Actions进行持续集成
- 配置文件: [.github/workflows/haskell-ci.yml](file:///workspace/.github/workflows/haskell-ci.yml)
- 测试多个GHC版本

---

## 9. 测试策略

### 9.1 测试框架
- 使用 **hspec** 作为测试框架
- 测试文件位于 [spec/](file:///workspace/spec/) 目录

### 9.2 测试数据
- 固定JSON响应文件位于 [fixtures/](file:///workspace/fixtures/)# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTPError !HttpException  -- HTTP错误
  | ParseError !Text          -- 解析错误
  | JsonError !Text           -- JSON错误
  | UserError !Text           -- 用户输入错误
```

---

## 8. 项目配置与构建

### 8.1 Cabal配置
- **文件**: [github.cabal](file:///workspace/github.cabal)
- **构建标志**:
  - `openssl`: 使用OpenSSL而非默认的tls

### 8.2 构建命令
```bash
# 构建项目
cabal build

# 运行测试
cabal test

# 安装
cabal install
```

### 8.3 CI/CD
- 使用GitHub Actions进行持续集成
- 配置文件: [.github/workflows/haskell-ci.yml](file:///workspace/.github/workflows/haskell-ci.yml)
- 测试多个GHC版本

---

## 9. 测试策略

### 9.1 测试框架
- 使用 **hspec** 作为测试框架
- 测试文件位于 [spec/](file:///workspace/spec/) 目录

### 9.2 测试数据
- 固定JSON响应文件位于 [fixtures/](file:///workspace/fixtures/)
- 使用 `file-embed` 嵌入测试数据

### 9.3 主要# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTPError !HttpException  -- HTTP错误
  | ParseError !Text          -- 解析错误
  | JsonError !Text           -- JSON错误
  | UserError !Text           -- 用户输入错误
```

---

## 8. 项目配置与构建

### 8.1 Cabal配置
- **文件**: [github.cabal](file:///workspace/github.cabal)
- **构建标志**:
  - `openssl`: 使用OpenSSL而非默认的tls

### 8.2 构建命令
```bash
# 构建项目
cabal build

# 运行测试
cabal test

# 安装
cabal install
```

### 8.3 CI/CD
- 使用GitHub Actions进行持续集成
- 配置文件: [.github/workflows/haskell-ci.yml](file:///workspace/.github/workflows/haskell-ci.yml)
- 测试多个GHC版本

---

## 9. 测试策略

### 9.1 测试框架
- 使用 **hspec** 作为测试框架
- 测试文件位于 [spec/](file:///workspace/spec/) 目录

### 9.2 测试数据
- 固定JSON响应文件位于 [fixtures/](file:///workspace/fixtures/)
- 使用 `file-embed` 嵌入测试数据

### 9.3 主要测试模块
- `GitHub.Actions.*Spec` - Actions API测试
- `GitHub.Activity# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTPError !HttpException  -- HTTP错误
  | ParseError !Text          -- 解析错误
  | JsonError !Text           -- JSON错误
  | UserError !Text           -- 用户输入错误
```

---

## 8. 项目配置与构建

### 8.1 Cabal配置
- **文件**: [github.cabal](file:///workspace/github.cabal)
- **构建标志**:
  - `openssl`: 使用OpenSSL而非默认的tls

### 8.2 构建命令
```bash
# 构建项目
cabal build

# 运行测试
cabal test

# 安装
cabal install
```

### 8.3 CI/CD
- 使用GitHub Actions进行持续集成
- 配置文件: [.github/workflows/haskell-ci.yml](file:///workspace/.github/workflows/haskell-ci.yml)
- 测试多个GHC版本

---

## 9. 测试策略

### 9.1 测试框架
- 使用 **hspec** 作为测试框架
- 测试文件位于 [spec/](file:///workspace/spec/) 目录

### 9.2 测试数据
- 固定JSON响应文件位于 [fixtures/](file:///workspace/fixtures/)
- 使用 `file-embed` 嵌入测试数据

### 9.3 主要测试模块
- `GitHub.Actions.*Spec` - Actions API测试
- `GitHub.ActivitySpec` - 活动API测试
- `GitHub.IssuesSpec` - 问题API# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTPError !HttpException  -- HTTP错误
  | ParseError !Text          -- 解析错误
  | JsonError !Text           -- JSON错误
  | UserError !Text           -- 用户输入错误
```

---

## 8. 项目配置与构建

### 8.1 Cabal配置
- **文件**: [github.cabal](file:///workspace/github.cabal)
- **构建标志**:
  - `openssl`: 使用OpenSSL而非默认的tls

### 8.2 构建命令
```bash
# 构建项目
cabal build

# 运行测试
cabal test

# 安装
cabal install
```

### 8.3 CI/CD
- 使用GitHub Actions进行持续集成
- 配置文件: [.github/workflows/haskell-ci.yml](file:///workspace/.github/workflows/haskell-ci.yml)
- 测试多个GHC版本

---

## 9. 测试策略

### 9.1 测试框架
- 使用 **hspec** 作为测试框架
- 测试文件位于 [spec/](file:///workspace/spec/) 目录

### 9.2 测试数据
- 固定JSON响应文件位于 [fixtures/](file:///workspace/fixtures/)
- 使用 `file-embed` 嵌入测试数据

### 9.3 主要测试模块
- `GitHub.Actions.*Spec` - Actions API测试
- `GitHub.ActivitySpec` - 活动API测试
- `GitHub.IssuesSpec` - 问题API测试
- `GitHub.ReposSpec` - 仓库API测试
- `GitHub.Users# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTPError !HttpException  -- HTTP错误
  | ParseError !Text          -- 解析错误
  | JsonError !Text           -- JSON错误
  | UserError !Text           -- 用户输入错误
```

---

## 8. 项目配置与构建

### 8.1 Cabal配置
- **文件**: [github.cabal](file:///workspace/github.cabal)
- **构建标志**:
  - `openssl`: 使用OpenSSL而非默认的tls

### 8.2 构建命令
```bash
# 构建项目
cabal build

# 运行测试
cabal test

# 安装
cabal install
```

### 8.3 CI/CD
- 使用GitHub Actions进行持续集成
- 配置文件: [.github/workflows/haskell-ci.yml](file:///workspace/.github/workflows/haskell-ci.yml)
- 测试多个GHC版本

---

## 9. 测试策略

### 9.1 测试框架
- 使用 **hspec** 作为测试框架
- 测试文件位于 [spec/](file:///workspace/spec/) 目录

### 9.2 测试数据
- 固定JSON响应文件位于 [fixtures/](file:///workspace/fixtures/)
- 使用 `file-embed` 嵌入测试数据

### 9.3 主要测试模块
- `GitHub.Actions.*Spec` - Actions API测试
- `GitHub.ActivitySpec` - 活动API测试
- `GitHub.IssuesSpec` - 问题API测试
- `GitHub.ReposSpec` - 仓库API测试
- `GitHub.UsersSpec` - 用户API测试

---

## 10. 扩展开发指南

#### GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTPError !HttpException  -- HTTP错误
  | ParseError !Text          -- 解析错误
  | JsonError !Text           -- JSON错误
  | UserError !Text           -- 用户输入错误
```

---

## 8. 项目配置与构建

### 8.1 Cabal配置
- **文件**: [github.cabal](file:///workspace/github.cabal)
- **构建标志**:
  - `openssl`: 使用OpenSSL而非默认的tls

### 8.2 构建命令
```bash
# 构建项目
cabal build

# 运行测试
cabal test

# 安装
cabal install
```

### 8.3 CI/CD
- 使用GitHub Actions进行持续集成
- 配置文件: [.github/workflows/haskell-ci.yml](file:///workspace/.github/workflows/haskell-ci.yml)
- 测试多个GHC版本

---

## 9. 测试策略

### 9.1 测试框架
- 使用 **hspec** 作为测试框架
- 测试文件位于 [spec/](file:///workspace/spec/) 目录

### 9.2 测试数据
- 固定JSON响应文件位于 [fixtures/](file:///workspace/fixtures/)
- 使用 `file-embed` 嵌入测试数据

### 9.3 主要测试模块
- `GitHub.Actions.*Spec` - Actions API测试
- `GitHub.ActivitySpec` - 活动API测试
- `GitHub.IssuesSpec` - 问题API测试
- `GitHub.ReposSpec` - 仓库API测试
- `GitHub.UsersSpec` - 用户API测试

---

## 10. 扩展开发指南

### 10.1 添加新API端点

1. 在 `GitHub.Data.*` 中# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTPError !HttpException  -- HTTP错误
  | ParseError !Text          -- 解析错误
  | JsonError !Text           -- JSON错误
  | UserError !Text           -- 用户输入错误
```

---

## 8. 项目配置与构建

### 8.1 Cabal配置
- **文件**: [github.cabal](file:///workspace/github.cabal)
- **构建标志**:
  - `openssl`: 使用OpenSSL而非默认的tls

### 8.2 构建命令
```bash
# 构建项目
cabal build

# 运行测试
cabal test

# 安装
cabal install
```

### 8.3 CI/CD
- 使用GitHub Actions进行持续集成
- 配置文件: [.github/workflows/haskell-ci.yml](file:///workspace/.github/workflows/haskell-ci.yml)
- 测试多个GHC版本

---

## 9. 测试策略

### 9.1 测试框架
- 使用 **hspec** 作为测试框架
- 测试文件位于 [spec/](file:///workspace/spec/) 目录

### 9.2 测试数据
- 固定JSON响应文件位于 [fixtures/](file:///workspace/fixtures/)
- 使用 `file-embed` 嵌入测试数据

### 9.3 主要测试模块
- `GitHub.Actions.*Spec` - Actions API测试
- `GitHub.ActivitySpec` - 活动API测试
- `GitHub.IssuesSpec` - 问题API测试
- `GitHub.ReposSpec` - 仓库API测试
- `GitHub.UsersSpec` - 用户API测试

---

## 10. 扩展开发指南

### 10.1 添加新API端点

1. 在 `GitHub.Data.*` 中定义数据类型
2. 在 `GitHub.Endpoints.*` 中实现请求构造函数
# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTPError !HttpException  -- HTTP错误
  | ParseError !Text          -- 解析错误
  | JsonError !Text           -- JSON错误
  | UserError !Text           -- 用户输入错误
```

---

## 8. 项目配置与构建

### 8.1 Cabal配置
- **文件**: [github.cabal](file:///workspace/github.cabal)
- **构建标志**:
  - `openssl`: 使用OpenSSL而非默认的tls

### 8.2 构建命令
```bash
# 构建项目
cabal build

# 运行测试
cabal test

# 安装
cabal install
```

### 8.3 CI/CD
- 使用GitHub Actions进行持续集成
- 配置文件: [.github/workflows/haskell-ci.yml](file:///workspace/.github/workflows/haskell-ci.yml)
- 测试多个GHC版本

---

## 9. 测试策略

### 9.1 测试框架
- 使用 **hspec** 作为测试框架
- 测试文件位于 [spec/](file:///workspace/spec/) 目录

### 9.2 测试数据
- 固定JSON响应文件位于 [fixtures/](file:///workspace/fixtures/)
- 使用 `file-embed` 嵌入测试数据

### 9.3 主要测试模块
- `GitHub.Actions.*Spec` - Actions API测试
- `GitHub.ActivitySpec` - 活动API测试
- `GitHub.IssuesSpec` - 问题API测试
- `GitHub.ReposSpec` - 仓库API测试
- `GitHub.UsersSpec` - 用户API测试

---

## 10. 扩展开发指南

### 10.1 添加新API端点

1. 在 `GitHub.Data.*` 中定义数据类型
2. 在 `GitHub.Endpoints.*` 中实现请求构造函数
3. 在 `GitHub.hs` 中重新导出
4. 添加测试和示例

# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTPError !HttpException  -- HTTP错误
  | ParseError !Text          -- 解析错误
  | JsonError !Text           -- JSON错误
  | UserError !Text           -- 用户输入错误
```

---

## 8. 项目配置与构建

### 8.1 Cabal配置
- **文件**: [github.cabal](file:///workspace/github.cabal)
- **构建标志**:
  - `openssl`: 使用OpenSSL而非默认的tls

### 8.2 构建命令
```bash
# 构建项目
cabal build

# 运行测试
cabal test

# 安装
cabal install
```

### 8.3 CI/CD
- 使用GitHub Actions进行持续集成
- 配置文件: [.github/workflows/haskell-ci.yml](file:///workspace/.github/workflows/haskell-ci.yml)
- 测试多个GHC版本

---

## 9. 测试策略

### 9.1 测试框架
- 使用 **hspec** 作为测试框架
- 测试文件位于 [spec/](file:///workspace/spec/) 目录

### 9.2 测试数据
- 固定JSON响应文件位于 [fixtures/](file:///workspace/fixtures/)
- 使用 `file-embed` 嵌入测试数据

### 9.3 主要测试模块
- `GitHub.Actions.*Spec` - Actions API测试
- `GitHub.ActivitySpec` - 活动API测试
- `GitHub.IssuesSpec` - 问题API测试
- `GitHub.ReposSpec` - 仓库API测试
- `GitHub.UsersSpec` - 用户API测试

---

## 10. 扩展开发指南

### 10.1 添加新API端点

1. 在 `GitHub.Data.*` 中定义数据类型
2. 在 `GitHub.Endpoints.*` 中实现请求构造函数
3. 在 `GitHub.hs` 中重新导出
4. 添加测试和示例

### 10.2 定义新数据类型

```haskell
-- 1.# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTPError !HttpException  -- HTTP错误
  | ParseError !Text          -- 解析错误
  | JsonError !Text           -- JSON错误
  | UserError !Text           -- 用户输入错误
```

---

## 8. 项目配置与构建

### 8.1 Cabal配置
- **文件**: [github.cabal](file:///workspace/github.cabal)
- **构建标志**:
  - `openssl`: 使用OpenSSL而非默认的tls

### 8.2 构建命令
```bash
# 构建项目
cabal build

# 运行测试
cabal test

# 安装
cabal install
```

### 8.3 CI/CD
- 使用GitHub Actions进行持续集成
- 配置文件: [.github/workflows/haskell-ci.yml](file:///workspace/.github/workflows/haskell-ci.yml)
- 测试多个GHC版本

---

## 9. 测试策略

### 9.1 测试框架
- 使用 **hspec** 作为测试框架
- 测试文件位于 [spec/](file:///workspace/spec/) 目录

### 9.2 测试数据
- 固定JSON响应文件位于 [fixtures/](file:///workspace/fixtures/)
- 使用 `file-embed` 嵌入测试数据

### 9.3 主要测试模块
- `GitHub.Actions.*Spec` - Actions API测试
- `GitHub.ActivitySpec` - 活动API测试
- `GitHub.IssuesSpec` - 问题API测试
- `GitHub.ReposSpec` - 仓库API测试
- `GitHub.UsersSpec` - 用户API测试

---

## 10. 扩展开发指南

### 10.1 添加新API端点

1. 在 `GitHub.Data.*` 中定义数据类型
2. 在 `GitHub.Endpoints.*` 中实现请求构造函数
3. 在 `GitHub.hs` 中重新导出
4. 添加测试和示例

### 10.2 定义新数据类型

```haskell
-- 1. 定义数据类型
data MyType = MyType
  { myTypeField1 :: !# GitHub API Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
**项目名称**: github  
**版本**: 0.30.0.2  
**描述**: 一个Haskell编写的GitHub API v3客户端库，提供类型安全的接口与GitHub服务交互。  
**许可证**: BSD 3-Clause  
**作者**: Mike Burns, John Wiegley, Oleg Grenrus  
**维护者**: Andreas Abel

### 1.2 项目功能
- 完整覆盖GitHub API v3的大部分功能
- 类型安全的API请求构造和响应解析
- 支持多种认证方式（Basic Auth, OAuth, JWT, Enterprise）
- 自动处理分页请求
- 支持多个媒体类型响应
- 提供大量示例代码

---

## 2. 项目架构

### 2.1 目录结构

```
/workspace/
├── src/                     # 源代码目录
│   ├── GitHub/             # 主要模块
│   │   ├── Data/           # 数据类型定义
│   │   │   ├── Actions/    # GitHub Actions相关数据类型
│   │   │   ├── Enterprise/ # GitHub Enterprise相关数据类型
│   │   │   ├── Webhooks/   # Webhook相关类型
│   │   │   ├── *.hs        # 各功能模块的数据类型
│   │   ├── Endpoints/      # API端点实现
│   │   │   ├── Actions/    # Actions端点
│   │   │   ├── Activity/   # 活动端点
│   │   │   ├── *.hs        # 各类API端点
│   │   ├── Internal/       # 内部模块
│   │   ├── Auth.hs         # 认证模块
│   │   ├── Data.hs         # 数据类型重导出
│   │   ├── Enterprise.hs   # Enterprise支持
│   │   ├── Request.hs      # 请求处理核心
│   ├── GitHub.hs           # 主入口模块
├── samples/                # 示例代码
│   ├── Activity/           # 活动相关示例
│   ├── Issues/             # 问题相关示例
│   ├── Repos/              # 仓库相关示例
│   ├── *.hs                # 其他示例
├── spec/                   # 测试规范
├── fixtures/               # 测试用的固定数据
├── .github/                # GitHub Workflows配置
├── github.cabal            # Cabal包管理文件
├── README.md               # 项目说明
├── LICENSE                 # 许可证文件
```

### 2.2 核心模块架构图

```
GitHub (主入口)
├── GitHub.Auth          # 认证模块
├── GitHub.Data          # 数据类型模块
│   ├── GitHub.Data.Definitions  # 基础类型定义
│   ├── GitHub.Data.Repos        # 仓库相关类型
│   ├── GitHub.Data.Issues       # 问题相关类型
│   ├── GitHub.Data.PullRequests # Pull Request类型
│   └── ...                      # 其他数据类型
├── GitHub.Endpoints     # API端点模块
│   ├── GitHub.Endpoints.Repos   # 仓库端点
│   ├── GitHub.Endpoints.Issues  # 问题端点
│   ├── GitHub.Endpoints.Users   # 用户端点
│   └── ...                      # 其他端点
└── GitHub.Request       # 请求处理核心
```

---

## 3. 主要模块职责

### 3.1 GitHub (主模块)
- **文件**: [GitHub.hs](file:///workspace/src/GitHub.hs)
- **职责**: 
  - 重导出所有请求构造函数和数据类型
  - 提供统一的访问点
  - 组织API功能分类

### 3.2 GitHub.Auth (认证模块)
- **文件**: [Auth.hs](file:///workspace/src/GitHub/Auth.hs)
- **职责**:
  - 定义认证数据类型和方法
  - 支持多种认证方式
  - 设置HTTP请求的认证头

**核心类型**:
```haskell
data Auth
  = BasicAuth BS.ByteString BS.ByteString  -- 用户名密码认证
  | OAuth Token                            -- OAuth令牌认证
  | JWT JWTToken                           -- JWT令牌认证
  | EnterpriseOAuth Text Token             -- Enterprise OAuth认证
```

### 3.3 GitHub.Data (数据模块)
- **文件**: [Data.hs](file:///workspace/src/GitHub/Data.hs)
- **职责**:
  - 定义所有GitHub API数据模型
  - 提供JSON序列化/反序列化实例
  - 类型安全的ID和Name包装

**关键子模块**:
- [GitHub.Data.Definitions](file:///workspace/src/GitHub/Data/Definitions.hs) - 基础类型定义
- [GitHub.Data.Repos](file:///workspace/src/GitHub/Data/Repos.hs) - 仓库数据类型
- [GitHub.Data.Issues](file:///workspace/src/GitHub/Data/Issues.hs) - 问题数据类型
- [GitHub.Data.PullRequests](file:///workspace/src/GitHub/Data/PullRequests.hs) - PR数据类型
- [GitHub.Data.Request](file:///workspace/src/GitHub/Data/Request.hs) - 请求类型

### 3.4 GitHub.Endpoints (端点模块)
- **职责**:
  - 实现具体的API端点
  - 构造请求对象
  - 处理参数

**主要子模块**:
- [GitHub.Endpoints.Repos](file:///workspace/src/GitHub/Endpoints/Repos.hs) - 仓库操作
- [GitHub.Endpoints.Issues](file:///workspace/src/GitHub/Endpoints/Issues.hs) - 问题操作
- [GitHub.Endpoints.Users](file:///workspace/src/GitHub/Endpoints/Users.hs) - 用户操作
- [GitHub.Endpoints.PullRequests](file:///workspace/src/GitHub/Endpoints/PullRequests.hs) - PR操作
- [GitHub.Endpoints.Actions.*](file:///workspace/src/GitHub/Endpoints/Actions) - GitHub Actions操作

### 3.5 GitHub.Request (请求处理核心)
- **文件**: [Request.hs](file:///workspace/src/GitHub/Request.hs)
- **职责**:
  - 定义请求类型和执行机制
  - 处理HTTP通信
  - 解析响应和错误处理
  - 支持分页请求

---

## 4. 关键类与函数说明

### 4.1 GenRequest 类型
这是库的核心请求类型，使用GADT定义：

```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
  Query        :: Paths -> QueryString -> GenRequest mt rw a
  PagedQuery   :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount 
               -> GenRequest mt rw a
  Command      :: CommandMethod -> Paths -> LBS.ByteString 
               -> GenRequest mt 'RW a
```

**参数说明**:
- `mt`: 媒体类型（如 JSON, Raw, Diff等）
- `rw`: 读写权限标记（RO=只读, RA=需认证读, RW=读写）
- `a`: 返回结果类型

### 4.2 认证相关
**类型**: `AuthMethod` 类
```haskell
class AuthMethod a where
  endpoint       :: a -> Maybe Text
  setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

**内置实现**:
- `Auth`: 完整认证类型
- `()`: 未认证模式

### 4.3 请求执行函数
- `github`: 执行带认证的请求
- `github'`: 执行未认证的请求
- `executeRequest`: 底层执行函数
- `executeRequest'`: 无认证版本
- `executeRequestWithMgr`: 使用自定义HTTP管理器

### 4.4 媒体类型 (MediaType)
支持多种响应格式：
```haskell
data MediaType a
  = MtJSON       -- JSON格式
  | MtRaw        -- 原始内容
  | MtDiff       -- Diff格式
  | MtPatch      -- Patch格式
  | MtSha        -- SHA格式
  | MtStar       -- 带星标时间戳的格式
  | MtRedirect   -- 重定向处理
  | MtStatus     -- 仅状态码
  | MtUnit       -- 空响应
  | MtPreview a  -- 预览API
```

### 4.5 数据类型标记
**Name 类型**: 类型安全的名称包装
```haskell
newtype Name a = Name Text
-- 例如: Name User, Name Repo, Name Organization
```

**Id 类型**: 类型安全的ID包装
```haskell
newtype Id a = Id Int
-- 例如: Id User, Id Repo, Id Issue
```

**构造函数**: `mkName`, `mkId`, `mkUserName`, `mkRepoName`等

---

## 5. 依赖关系

### 5.1 核心依赖
| 依赖库 | 用途 |
|--------|------|
| `base` | Haskell基础库 |
| `aeson` | JSON解析和序列化 |
| `http-client` | HTTP客户端功能 |
| `http-client-tls` 或 `http-client-openssl` | TLS/SSL支持 |
| `http-types` | HTTP类型定义 |
| `text` | 文本处理 |
| `bytestring` | 字节串处理 |
| `vector` | 高效向量数据结构 |
| `containers` | 容器数据结构 |
| `time` | 时间处理 |
| `network-uri` | URI处理 |
| `binary` | 二进制序列化 |
| `hashable` | 哈希功能 |
| `deepseq` | 严格求值 |
| `exceptions` | 异常处理 |
| `transformers` | 转换器Monad |
| `mtl` | Monad转换器库 |

### 5.2 可选依赖
- `openssl` 标志: 使用OpenSSL而非tls库

### 5.3 测试依赖
- `hspec` - 测试框架
- `file-embed` - 嵌入测试文件

---

## 6. 工作流程与使用方式

### 6.1 基本使用流程

1. **导入模块**
```haskell
import qualified GitHub as GH
import GitHub (github, github')
```

2. **认证（可选）**
```haskell
let auth = GH.OAuth "your-token-here"
```

3. **构造请求**
```haskell
let request = GH.userInfoForR "username"
```

4. **执行请求**
```haskell
result <- GH.github auth request
-- 或未认证版本
result <- GH.github' request
```

5. **处理结果**
```haskell
case result of
  Left err -> print err
  Right user -> print (GH.userLogin user)
```

### 6.2 典型用例示例

#### 示例1: 获取用户信息
```haskell
import Prelude.Compat
import Data.Text (Text)
import qualified GitHub as GH

main :: IO ()
main = do
  result <- GH.github' $ GH.userInfoForR "phadej"
  case result of
    Left err -> print err
    Right user -> print $ GH.userLogin user
```

#### 示例2: 列出仓库问题
```haskell
let auth = GH.OAuth "token"
result <- GH.github auth $ 
  GH.issuesForRepoR "owner" "repo" GH.stateAll GH.FetchAll
```

#### 示例3: 创建问题
```haskell
let newIssue = GH.NewIssue
  { GH.newIssueTitle = "Issue Title"
  , GH.newIssueBody = Just "Issue description"
  , GH.newIssueAssignee = Nothing
  , GH.newIssueMilestone = Nothing
  , GH.newIssueLabels = []
  }
result <- GH.github auth $ 
  GH.createIssueR "owner" "repo" newIssue
```

### 6.3 分页处理
库自动处理分页，使用 `FetchCount` 控制：
- `FetchAll`: 获取所有页
- `FetchAtLeast n`: 至少获取n个元素
- `FetchPage (PageParams perPage page)`: 获取指定页

---

## 7. 数据模型

### 7.1 核心实体

#### User (用户)
```haskell
data User = User
  { userId          :: !(Id User)
  , userLogin       :: !(Name User)
  , userName        :: !(Maybe Text)
  , userType        :: !OwnerType
  , userCreatedAt   :: !UTCTime
  , userPublicGists :: !Int
  , userAvatarUrl   :: !URL
  , userFollowers   :: !Int
  , userFollowing   :: !Int
  -- ... 更多字段
  }
```

#### Repo (仓库)
```haskell
data Repo = Repo
  { repoId              :: !(Id Repo)
  , repoName            :: !(Name Repo)
  , repoOwner           :: !SimpleOwner
  , repoPrivate         :: !Bool
  , repoHtmlUrl         :: !URL
  , repoDescription     :: !(Maybe Text)
  , repoForksCount      :: !Int
  , repoStargazersCount :: !Int
  -- ... 更多字段
  }
```

#### Issue (问题)
```haskell
data Issue = Issue
  { issueNumber     :: !IssueNumber
  , issueTitle      :: !Text
  , issueBody       :: !(Maybe Text)
  , issueState      :: !IssueState
  , issueUser       :: !SimpleUser
  , issueLabels     :: !(Vector IssueLabel)
  -- ... 更多字段
  }
```

### 7.2 错误处理
```haskell
data Error
  = HTTPError !HttpException  -- HTTP错误
  | ParseError !Text          -- 解析错误
  | JsonError !Text           -- JSON错误
  | UserError !Text           -- 用户输入错误
```

---

## 8. 项目配置与构建

### 8.1 Cabal配置
- **文件**: [github.cabal](file:///workspace/github.cabal)
- **构建标志**:
  - `openssl`: 使用OpenSSL而非默认的tls

### 8.2 构建命令
```bash
# 构建项目
cabal build

# 运行测试
cabal test

# 安装
cabal install
```

### 8.3 CI/CD
- 使用GitHub Actions进行持续集成
- 配置文件: [.github/workflows/haskell-ci.yml](file:///workspace/.github/workflows/haskell-ci.yml)
- 测试多个GHC版本

---

## 9. 测试策略

### 9.1 测试框架
- 使用 **hspec** 作为测试框架
- 测试文件位于 [spec/](file:///workspace/spec/) 目录

### 9.2 测试数据
- 固定JSON响应文件位于 [fixtures/](file:///workspace/fixtures/)
- 使用 `file-embed` 嵌入测试数据

### 9.3 主要测试模块
- `GitHub.Actions.*Spec` - Actions API测试
- `GitHub.ActivitySpec` - 活动API测试
- `GitHub.IssuesSpec` - 问题API测试
- `GitHub.ReposSpec` - 仓库API测试
- `GitHub.UsersSpec` - 用户API测试

---

## 10. 扩展开发指南

### 10.1 添加新API端点

1. 在 `GitHub.Data.*` 中定义数据类型
2. 在 `GitHub.Endpoints.*` 中实现请求构造函数
3. 在 `GitHub.hs` 中重新导出
4. 添加测试和示例

### 10.2 定义新数据类型

```haskell
-- 1. 定义数据类型
data MyType = MyType
  { myTypeField1 :: !Text
  , myTypeField2 :: !Int
  } deriving (Show, Eq,