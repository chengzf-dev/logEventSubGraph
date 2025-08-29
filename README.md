# InfoContract Subgraph

这是一个用于索引 InfoContract 智能合约的 The Graph 子图项目。该子图监听 `InstructorCreated` 事件，并将数据存储在去中心化的索引网络中，提供 GraphQL API 进行查询。

## 合约信息

- **合约地址**: `0x5d66ac89CB632c4354bd205545c71f9DEfFB4384`
- **网络**: Sepolia 测试网
- **起始区块**: 9069955
- **索引事件**: `InstructorCreated(uint256 indexed id, string name, uint256 indexed age)`

## 项目结构

```
logEvent/
├── package.json          # 项目配置和依赖
├── subgraph.yaml        # 子图配置文件
├── schema.graphql       # GraphQL 数据模型定义
├── abis/
│   └── InfoContract.json # 合约 ABI 文件
├── src/
│   └── mapping.ts       # 事件处理逻辑
└── README.md           # 项目说明文档
```

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 生成代码

```bash
npm run codegen
```

### 3. 构建子图

```bash
npm run build
```

### 4. 部署子图

#### 本地部署（需要先启动本地 Graph 节点）

```bash
npm run create-local
npm run deploy-local
```

#### 部署到 The Graph Studio

1. 访问 [The Graph Studio](https://thegraph.com/studio/)
2. 创建新的子图项目
3. 获取部署密钥并设置：

```bash
graph auth --studio <DEPLOY_KEY>
```

4. 部署到 Studio：

```bash
npm run deploy-studio
```

## 数据模型

### Instructor 实体

```graphql
type Instructor @entity {
  id: Bytes!                    # 唯一标识符 (交易哈希 + 日志索引)
  instructorId: BigInt!         # 合约中的讲师 ID
  name: String!                 # 讲师姓名
  age: BigInt!                  # 讲师年龄
  blockNumber: BigInt!          # 区块号
  blockTimestamp: BigInt!       # 区块时间戳
  transactionHash: Bytes!       # 交易哈希
}
```

## GraphQL 查询示例

### 查询所有讲师

```graphql
{
  instructors {
    id
    instructorId
    name
    age
    blockNumber
    blockTimestamp
    transactionHash
  }
}
```

### 按 ID 查询特定讲师

```graphql
{
  instructor(id: "0x...") {
    instructorId
    name
    age
    blockNumber
  }
}
```

### 按年龄筛选讲师

```graphql
{
  instructors(where: { age_gte: "25" }) {
    instructorId
    name
    age
  }
}
```

### 全文搜索讲师姓名

```graphql
{
  instructorSearch(text: "John") {
    instructorId
    name
    age
  }
}
```

## 开发说明

### 修改数据模型

1. 编辑 `schema.graphql` 文件
2. 运行 `npm run codegen` 重新生成代码
3. 更新 `src/mapping.ts` 中的处理逻辑
4. 重新构建和部署

### 添加新的事件处理

1. 在 `subgraph.yaml` 中添加新的事件映射
2. 在 `src/mapping.ts` 中实现对应的处理函数
3. 更新 `schema.graphql`（如需要）

## 注意事项

- 确保合约地址和网络配置正确
- 起始区块应该是合约部署的区块号或稍早的区块
- 部署前请确保有足够的 ETH 支付 Gas 费用
- 子图同步可能需要一些时间，请耐心等待

## 相关链接

- [The Graph 官方文档](https://thegraph.com/docs/)
- [Graph CLI 文档](https://github.com/graphprotocol/graph-cli)
- [AssemblyScript 文档](https://www.assemblyscript.org/)
- [Sepolia 测试网浏览器](https://sepolia.etherscan.io/)

## 许可证

MIT License