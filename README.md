# WorldQuant Alpha Research Playbook

一套以**经济假设、受控证伪、停止规则和完整证据链**为核心的 WorldQuant BRAIN Alpha 研究方法论。

> Unofficial and independent. This project is not affiliated with or endorsed by WorldQuant.

## 为什么建立这个项目

Alpha 研究很容易退化成参数扫描：不断修改窗口、拼接字段，直到出现一个漂亮的回测结果。本项目采用相反的方式：先定义经济假设和失败条件，再使用最小表达式验证；只有基线接近门槛时，才投入额外模拟做稳健性测试。

目标不是生成更多公式，而是提高以下能力：

- 提出经济来源清晰、与现有组合不同的假设；
- 快速证伪弱信号，减少无意义模拟；
- 区分公式差异与真正的经济独立性；
- 防止多重检验、参数峰值和组合装饰造成的过拟合；
- 保存可复现的实验、拒绝与提交证据。

## 核心原则

1. **研究经济假设，而不是公式字符串。**
2. **从最小可解释基线开始。**
3. **一次只改变一个概念变量。**
4. **弱基线及时停止，不做参数扫描。**
5. **多腿表达式必须执行独立消融。**
6. **平台检查是准入条件，不是质量认证。**
7. **数值相关性通过，不代表经济风险来源独立。**
8. **搜索越多，所需稳健性证据越强。**
9. **没有有效候选是正常且有价值的研究结果。**
10. **保存失败原因，比只保存胜出公式更重要。**

## 快速开始

1. 复制实验模板：

   ```bash
   cp templates/experiment-log.md my-experiment.md
   ```

2. 回测前填写研究契约、假设、复杂度预算和停止条件。
3. 每次模拟记录一行候选，并注明相对父候选的唯一变化。
4. 使用示例分析脚本诊断候选：

   ```bash
   node scripts/analyze_candidates.mjs examples/candidates.csv
   ```

5. 检查研究日志是否完整：

   ```bash
   node scripts/validate_experiment_log.mjs examples/experiment-log.md
   ```

6. 只有基线接近研究门槛时，才按照稳健性协议继续测试。

## 项目结构

```text
.
├── SKILL.md                         # 可复用的研究 Skill
├── docs/
│   ├── methodology.md              # 完整方法论
│   ├── failure-atlas.md            # 常见失败模式与处置
│   ├── robustness-protocol.md      # 稳健性测试顺序
│   └── scoring-day-decision.md     # 组合边际决策框架
├── templates/
│   ├── experiment-log.md           # 单轮实验记录模板
│   └── submission-review.md        # 提交前复核模板
├── scripts/
│   ├── analyze_candidates.mjs      # 候选指标联合诊断
│   └── validate_experiment_log.mjs # 日志完整性检查
└── examples/                       # 完全虚构、匿名化示例
```

## 边界

本项目：

- 不提供真实账户凭证、Cookie、Alpha ID 或正在使用的完整公式；
- 不转载受限论坛、私有数据集说明或非公开平台材料；
- 不自动提交 Alpha，也不绕过 CAPTCHA、限速、账户或平台控制；
- 不声称任何内部启发式阈值是平台官方规则；
- 不保证回测表现、提交资格、积分或未来收益。

平台规则和检查可能变化，始终以当前 BRAIN 页面和条款为准。

## 推荐阅读顺序

1. `docs/methodology.md`
2. `docs/failure-atlas.md`
3. `docs/robustness-protocol.md`
4. `templates/experiment-log.md`
5. `docs/scoring-day-decision.md`
