import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "热水器故障";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "heater_trouble",
    description: "热水器故障：按参数返回排查步骤（电路燃气请找专业）。",
    parameters: {"type":{"type":"string","description":"类型：电热水器不热/燃气点不着/水温忽冷忽热，默认电热水器不热"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const type = a.type || "电热水器";
  const t = { "电热水器不热": "查加热棒（水垢）→温控→漏保", "燃气热水器点不着": "查电池/燃气→水压→点火器", "水温忽冷忽热": "查水压不稳/燃气流量→混水阀" }[type] || "查加热";
  return { output: { type, check: t, note: "热水器：电热水器每年除垢（加热棒结垢影响加热）；燃气款查电池（常见的'点不着'）。涉及燃气/电路务必找专业。" } };
})(args),
  }));
}

export { apply, inject, name };
