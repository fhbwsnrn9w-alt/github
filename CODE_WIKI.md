# GitHub Haskell Client - Code Wiki

## 1. 项目概述

### 1.1 项目简介
这是一个用于Haskell编程语言的GitHub API v3客户端库。它提供了全面的GitHub API功能，包括活动、仓库、问题、拉取请求、组织管理等的完整访问接口。

### 1.2 项目信息
- **包名**: `github`
- **版本**: 0.30.0.2
- **许可**: BSD-3-Clause
- **维护者**: Andreas Abel
- **作者**: Mike Burns, John Wiegley, Oleg Grenrus

### 1.3 支持的GHC版本
- GHC 8.2.2 至 GHC 9.14.1

---

## 2. 项目架构

### 2.1 模块组织结构

```
src/
├── GitHub.hs                          # 主入口模块，重新导出所有API
├── GitHub/
│   ├── Auth.hs                        # 认证相关
│   ├── Data.hs                        # 数据类型重新导出
│   ├── Enterprise.hs                  # 企业版GitHub支持
│   ├── Request.hs                     # 请求处理
│   ├── Internal/
│   │   └── Prelude.hs                 # 内部Prelude
│   ├── Data/                          # 数据类型定义
│   │   ├── Actions/                   # GitHub Actions API数据
│   │   ├── Activities.hs
│   │   ├── Comments.hs
│   │   ├── Content.hs
│   │   ├── Definitions.hs
│   │   ├── DeployKeys.hs
│   │   ├── Deployments.hs
│   │   ├── Email.hs
│   │   ├── Enterprise.hs
│   │   ├── Events.hs
│   │   ├── Gists.hs
│   │   ├── GitData.hs
│   │   ├── Id.hs
│   │   ├── Invitation.hs
│   │   ├── Issues.hs
│   │   ├── Milestone.hs
│   │   ├── Name.hs
│   │   ├── Options.hs
│   │   ├── PublicSSHKeys.hs
│   │   ├── PullRequests.hs
│   │   ├── RateLimit.hs
│   │   ├── Reactions.hs
│   │   ├── Releases.hs
│   │   ├── Repos.hs
│   │   ├── Request.hs
│   │   ├── Reviews.hs
│   │   ├── Search.hs
│   │   ├── Statuses.hs
│   │   ├── Teams.hs
│   │   ├── URL.hs
│   │   └── Webhooks/
│   │       ├── Validate.hs
│   │       └── Webhooks.hs
│   └── Endpoints/                     # API端点实现
│       ├── Actions/
│       ├── Activity/
│       ├── Enterprise/
│       ├── Gists/
│       ├── GitData/
│       ├── Issues/
│       ├── Organizations/
│       ├── PullRequests/
│       ├── RateLimit.hs
│       ├── Reactions.hs
│       ├── Repos/
│       ├── Search.hs
│       └── Users/
```

### 2.2 依赖项

#### 核心依赖
- `base`: GHC基础库
- `aeson`: JSON解析与序列化
- `http-client`: HTTP客户端功能
- `http-types`: HTTP类型和常量
- `text`: 文本处理
- `vector`: 高效可变向量
- `containers`: 容器数据结构
- `binary`: 二进制序列化
- `deepseq`: 深度求值
- `exceptions`: 异常处理
- `mtl`: 单子转换器库
- `time`: 时间处理

#### 条件依赖
- 启用`openssl`标志时: `HsOpenSSL`, `HsOpenSSL-x509-system`, `http-client-openssl`
- 禁用`openssl`标志时: `http-client-tls`, `tls`

---

## 3. 核心概念

### 3.1 请求构造与执行模式

这个库的设计是**将请求构造与请求执行分离**：

1. **构造请求** (以 `R` 结尾的函数):
   - 创建一个 `Request` 类型的值
   - 类型安全的路径和查询参数
   - 例如: `userInfoForR`, `repositoryR`

2. **执行请求**:
   - `github`: 带认证执行请求
   - `github'`: 无认证执行请求
   - `executeRequest`: 直接执行请求
   - `executeRequest'`: 无认证直接执行请求

### 3.2 关键类型

#### `Request` 类型
```haskell
type Request = GenRequest 'MtJSON
```

这是最常用的请求类型，表示期望JSON响应。

#### `GenRequest` 类型
```haskell
data GenRequest (mt :: MediaType *) (rw :: RW) a where
    Query      :: Paths -> QueryString -> GenRequest mt rw a
    PagedQuery :: (a ~ t b, Foldable t, Semigroup a) 
               => Paths -> QueryString -> FetchCount -> GenRequest mt rw a
    Command    :: CommandMethod -> Paths -> LBS.ByteString -> GenRequest mt 'RW a
```

- `mt`: 媒体类型
- `rw`: 读写权限标记
- `a`: 结果类型

#### `RW` (读写权限)
```haskell
data RW
    = RO  -- 只读，不一定需要认证
    | RA  -- 需认证读取
    | RW  -- 读写，需要认证
```

#### `MediaType` (媒体类型)
```haskell
data MediaType a
    = MtJSON       -- application/vnd.github.v3+json
    | MtRaw        -- application/vnd.github.v3.raw
    | MtDiff       -- application/vnd.github.v3.diff
    | MtPatch      -- application/vnd.github.v3.patch
    | MtSha        -- application/vnd.github.v3.sha
    | MtStar       -- application/vnd.github.v3.star+json
    | MtRedirect   -- 用于处理重定向
    | MtStatus     -- 解析状态码
    | MtUnit       -- 总是成功
    | MtPreview  a -- 预览媒体类型
```

#### `FetchCount` (分页控制)
```haskell
data FetchCount
    = FetchAtLeast !Word  -- 获取至少指定数量的项目
    | FetchAll           -- 获取所有项目
    | FetchPage PageParams  -- 获取指定页
```

### 3.3 认证方式

```haskell
data Auth
    = BasicAuth BS.ByteString BS.ByteString  -- 用户名和密码
    | OAuth Token                            -- OAuth令牌
    | JWT JWTToken                           -- JWT令牌
    | EnterpriseOAuth Text Token             -- 自定义端点和OAuth令牌
```

**认证方法类型类** `AuthMethod`:
```haskell
class AuthMethod a where
    endpoint       :: a -> Maybe Text
    setAuthRequest :: a -> HTTP.Request -> HTTP.Request
```

注意，`()` 是一个 `AuthMethod` 实例，表示无认证。

### 3.4 错误处理

```haskell
data Error
    = HTTPError !HttpException  -- HTTP错误
    | ParseError !Text          -- 解析错误
    | JsonError !Text           -- JSON格式错误
    | UserError !Text           -- 用户输入错误
```

---

## 4. 主要模块说明

### 4.1 `GitHub` (主入口)
**位置**: `/workspace/src/GitHub.hs`

这个模块重新导出所有API端点和数据类型。是使用该库的主要入口点。

**主要导出**:
- 所有端点请求构造函数 (以 `R` 结尾)
- 所有数据类型
- 所有请求执行函数

### 4.2 `GitHub.Auth`
**位置**: `/workspace/src/GitHub/Auth.hs`

提供认证相关的类型和函数。

**关键内容**:
- `Auth` 数据类型: 多种认证方式
- `AuthMethod` 类型类
- `Token` 和 `JWTToken` 类型别名

### 4.3 `GitHub.Request`
**位置**: `/workspace/src/GitHub/Request.hs`

核心请求处理模块，提供:
- 请求执行函数 (`github`, `github'`, `executeRequest`等)
- 请求类型 (`GenRequest`, `Request`)
- 响应解析类型类 (`Accept`, `ParseResponse`)
- 分页处理 (`performPagedRequest`)

**关键函数**:
```haskell
-- 便捷执行函数
github :: (AuthMethod am, GitHubRW req res) => am -> req -> res
github' :: GitHubRO req res => req -> res

-- 直接执行函数
executeRequest :: (AuthMethod am, ParseResponse mt a) 
               => am -> GenRequest mt rw a -> IO (Either Error a)
executeRequest' :: ParseResponse mt a 
                => GenRequest mt 'RO a -> IO (Either Error a)

-- 带管理器的执行
executeRequestWithMgr :: (AuthMethod am, ParseResponse mt a) 
                      => Manager -> am -> GenRequest mt rw a -> IO (Either Error a)
```

### 4.4 `GitHub.Data` 模块组

提供所有GitHub API数据结构的定义。

#### `GitHub.Data.Definitions`
**位置**: `/workspace/src/GitHub/Data/Definitions.hs`

定义核心数据类型:
- `Error`: 错误类型
- `OwnerType`: 所有者类型 (用户/组织/机器人)
- `SimpleUser`, `SimpleOrganization`, `SimpleOwner`: 简化的所有者类型
- `User`, `Organization`: 完整的用户和组织类型
- `Owner`: 可以是用户或组织的包装类型
- `IssueNumber`, `IssueLabel` 等

#### `GitHub.Data.Request`
**位置**: `/workspace/src/GitHub/Data/Request.hs`

定义请求相关类型:
- `GenRequest` 类型
- `CommandMethod`: HTTP方法 (POST, PATCH, PUT, DELETE)
- `FetchCount`: 分页控制
- `IsPathPart`: 路径部分类型类

#### 其他 Data 模块
- `GitHub.Data.Repos`: 仓库相关类型
- `GitHub.Data.Issues`: 问题相关类型
- `GitHub.Data.PullRequests`: 拉取请求相关类型
- `GitHub.Data.Search`: 搜索相关类型
- `GitHub.Data.Actions.*`: GitHub Actions 相关类型
- 等等

### 4.5 `GitHub.Endpoints` 模块组

提供所有GitHub API端点的请求构造函数。

#### `GitHub.Endpoints.Repos`
**位置**: `/workspace/src/GitHub/Endpoints/Repos.hs`

仓库相关端点:
- `repositoryR`: 查询单个仓库
- `userReposR`: 列出用户仓库
- `organizationReposR`: 列出组织仓库
- `currentUserReposR`: 列出当前用户仓库
- `createRepoR`: 创建仓库
- `editRepoR`: 编辑仓库
- 等等

#### 其他 Endpoints 模块
- `GitHub.Endpoints.Issues`: 问题相关端点
- `GitHub.Endpoints.PullRequests`: 拉取请求相关端点
- `GitHub.Endpoints.Users`: 用户相关端点
- `GitHub.Endpoints.Organizations`: 组织相关端点
- `GitHub.Endpoints.Search`: 搜索相关端点
- `GitHub.Endpoints.Actions.*`: GitHub Actions 相关端点
- 等等

---

## 5. 使用示例

### 5.1 基本使用模式

```haskell
{-# LANGUAGE OverloadedStrings #-}

import qualified GitHub as GH
import Data.Text (Text)

-- 示例 1: 无认证获取用户信息
example1 :: IO ()
example1 = do
    possibleUser <- GH.github' GH.userInfoForR "phadej"
    print possibleUser

-- 示例 2: 带认证获取仓库信息
example2 :: GH.Auth -> IO ()
example2 auth = do
    possibleRepo <- GH.github auth GH.repositoryR "haskell-github" "github"
    print possibleRepo

-- 示例 3: 分页查询
example3 :: IO ()
example3 = do
    possibleRepos <- GH.github' GH.userReposR "phadej" GH.RepoPublicityAll GH.FetchAll
    print possibleRepos
```

### 5.2 认证设置

```haskell
-- 使用OAuth令牌
auth :: GH.Auth
auth = GH.OAuth "your-token-here"

-- 使用Basic认证
authBasic :: GH.Auth
authBasic = GH.BasicAuth "username" "password"

-- 使用JWT
authJWT :: GH.Auth
authJWT = GH.JWT "your-jwt-token"

-- 使用企业版GitHub
authEnterprise :: GH.Auth
authEnterprise = GH.EnterpriseOAuth "https://github.example.com/api/v3" "your-token"
```

### 5.3 错误处理

```haskell
import qualified GitHub as GH
import Data.Either (either)

handleResponse :: Show a => Either GH.Error a -> IO ()
handleResponse = either handleError print
  where
    handleError :: GH.Error -> IO ()
    handleError (GH.HTTPError e)  = putStrLn $ "HTTP Error: " ++ show e
    handleError (GH.ParseError t) = putStrLn $ "Parse Error: " ++ show t
    handleError (GH.JsonError t)  = putStrLn $ "JSON Error: " ++ show t
    handleError (GH.UserError t)  = putStrLn $ "User Error: " ++ show t
```

---

## 6. 构建与开发

### 6.1 Cabal配置

**文件**: `/workspace/github.cabal`

**库配置**:
- 源目录: `src/`
- 语言: Haskell2010
- 标志: `openssl` (可选，使用OpenSSL而非TLS)

**测试套件**:
- 测试文件: `spec/`
- 使用: `hspec`

### 6.2 构建命令

```bash
# 构建库
cabal build

# 运行测试
cabal test

# 安装
cabal install
```

### 6.3 贡献指南

参见 `/workspace/CONTRIBUTING.md`。

---

## 7. 关键设计模式

### 7.1 类型安全的标识符和名称

使用带标签的类型来避免混淆:

```haskell
newtype Id a = Id Int
newtype Name a = N Text
```

这样可以在编译时防止错误地将用户ID传递给需要仓库ID的函数。

### 7.2 分阶段设计: 数据、请求、执行

1. **数据层** (`GitHub.Data.*`): 定义数据结构和JSON解析
2. **请求层** (`GitHub.Endpoints.*`): 构造API请求
3. **执行层** (`GitHub.Request`): 发送请求并处理响应

### 7.3 GADTs用于类型安全的请求

`GenRequest` 是一个GADT，它在类型中编码了:
- 响应的媒体类型
- 是否需要认证
- 返回结果的类型

这提供了很好的类型安全性。

### 7.4 类型类用于多态性

- `AuthMethod`: 支持多种认证方式
- `Accept` 和 `ParseResponse`: 支持多种响应格式
- `IsPathPart`: 支持多种类型作为URL路径部分
- `GitHubRW`/`GitHubRO`: 提供便捷的 `github`/`github'` 函数

---

## 8. 功能特性总结

### 8.1 支持的API区域

- ✅ 活动 (Activity)
- ✅ 仓库 (Repos)
- ✅ 问题 (Issues)
- ✅ 拉取请求 (Pull Requests)
- ✅ 组织 (Organizations)
- ✅ 用户 (Users)
- ✅ 搜索 (Search)
- ✅ Gists
- ✅ Git数据 (Git Data)
- ✅ 团队 (Teams)
- ✅ 部署 (Deployments)
- ✅ 发布 (Releases)
- ✅ 速率限制 (Rate Limit)
- ✅ GitHub Actions
- ✅ Webhooks
- ✅ 企业版GitHub (Enterprise)
- ✅ 反应 (Reactions)

### 8.2 特色功能

- 完整的认证支持 (OAuth, JWT, Basic Auth, Enterprise)
- 分页查询支持
- 类型安全的API
- 可扩展的媒体类型支持
- 预览API支持 (通过 `MtPreview`)
- 多种响应格式支持 (JSON, raw, diff, patch, sha)

---

## 9. 版本历史

参见 `/workspace/CHANGELOG.md` 了解详细的版本更新历史。

**最新版本 (0.30.0.2) 改进**:
- 修复 issue #531
- 允许 `http-client-tls-0.4`

---

## 10. 进一步阅读

- 官方文档: https://hackage.haskell.org/package/github
- GitHub API v3文档: https://developer.github.com/v3/
- 示例代码: 查看 `/workspace/samples/` 目录
- 测试代码: 查看 `/workspace/spec/` 目录
