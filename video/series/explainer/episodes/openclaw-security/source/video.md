# OpenAI 怎么管住 500 多个常驻小龙虾：OpenClaw 五层安全防线拆解

常驻 agent 二十四小时自己跑、自己改配置写代码，一旦跑偏，攻击其实来自系统内部。这期拆解 OpenAI 开发者博客公开的实战方案，看他们靠哪五道防线在全公司安全跑起五百多个 OpenClaw：把 Gateway 控制面与 Harness 执行面拆进不同集群、用 Codex Linux 沙箱锁死网络与目录、加 Auto-review 模型审批、拆分专属身份与服务账号，再配合全量审计与开源 OCE。
