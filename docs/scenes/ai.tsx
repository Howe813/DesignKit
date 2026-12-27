import React, { useState, useEffect } from "react";

import {
  Button,
  TaskProgress,
  ToolCall,
  ActionApproval,
  reviewAction,
  type ActionApprovalState,
  type ActionApprovalEvent,
  Accordion,
} from "@howeg/designkit";
import "@howeg/designkit/styles.css";
const prices = [63640, 2280, 144, 9.24, 0.68],
  assets = ["BTC", "ETH", "SOL", "LINK", "XRP"];
const trades = Array.from({ length: 104 }, (_, i) => {
  const n = (i * 7 + Math.floor(i / 3)) % 5,
    price = +(prices[n] * (1 + Math.sin(i * 1.7) * 0.05)).toFixed(2),
    qty = +(
      (250 +
        Math.abs(Math.cos(i * 7)) *
          3720 *
          (1 + 0.26 * Math.sin(i * 0.14) + 0.18 * Math.cos(i * 0.32))) /
      prices[n]
    ).toFixed(5);
  return {
    id: "T" + (59182 - i),
    time:
      "12/" +
      String(26 - Math.floor(i / 8)).padStart(2, "0") +
      " " +
      String(23 - (i % 8) * 3).padStart(2, "0") +
      ":" +
      String(10 + ((i * 37) % 49)),
    asset: assets[n],
    side: i % 7 < 4 ? "买入" : "卖出",
    price,
    qty,
    total: +(qty * price).toFixed(2),
  };
});
const money = (n: number) =>
  n.toLocaleString("zh-CN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
export default function View() {
  const proposal: ActionApprovalState = {
    target: "12月成交汇总.csv",
    action: "写入成交汇总",
    summary: "按资产汇总 104 笔模拟成交，生成 5 行记录。原始明细保持不变。",
    revision: 1,
    phase: "pending",
  };
  const [{ state, log }, dispatch] = React.useReducer(
    (
      session: { state: ActionApprovalState; log: string[] },
      event: ActionApprovalEvent,
    ) => {
      const prev = session.state,
        state = reviewAction(prev, event);
      if (prev.phase === state.phase || state.phase === "pending")
        return { ...session, state };
      const decision = {
        approved: "已批准",
        completed: "模拟完成",
        rejected: "已拒绝",
        invalidated: "授权失效",
      }[state.phase];
      const entry =
        "版本 " + prev.revision + "　" + prev.target + "　" + decision;
      return { state, log: [entry, ...session.log] };
    },
    { state: proposal, log: [] as string[] },
  );
  const [timeout, fail] = useState(false);
  const done = state.phase === "completed";
  const rejected = state.phase === "rejected";
  const progress = timeout
    ? "核对中断"
    : done
      ? "已完成"
      : rejected
        ? "已停止"
        : state.phase === "approved"
          ? "已批准"
          : "等待审阅";

  return (
    <div className="review-demo">
      <style>{`.review-demo {
  display: grid;
  gap: var(--dk-space-6);
  max-width: 44rem;
  grid-template-columns: minmax(0, 1fr);
  font-variant-numeric: tabular-nums;
}
.review-demo > p {
  color: var(--dk-text-secondary);
}
.review-demo > section {
  gap: 0 !important;
}
.review-demo h2 {
  padding-block-end: var(--dk-space-2);
}
.review-demo > .dk-button {
  justify-self: start;
}
.review-demo .dk-approval {
  margin-block-start: var(--dk-space-2);
}
.review-demo .dk-approval > p {
  color: var(--dk-text-secondary);
}
.review-demo .dk-dialog strong {
  overflow-wrap: anywhere;
}
`}</style>
      <TaskProgress
        label="生成交易月报"
        done={timeout ? 1 : done ? 3 : 2}
        total={3}
        status={progress}
      />
      <p>本地演示。不会调用模型、连接账户或写入文件。</p>
      <section>
        <h2>工具调用</h2>
        <ToolCall
          name="读取成交记录"
          parameters="12 月 14 日至 26 日"
          result={trades.length + " 笔模拟记录"}
          status="已完成"
        />
        <ToolCall
          name="核对资产总额"
          parameters={trades.length + " 笔成交"}
          result={
            timeout ? (
              "核对超时，尚未生成汇总。"
            ) : (
              <div>
                {assets.map((a) => (
                  <div className="dk-row" key={a}>
                    <span>{a}</span>
                    <span>
                      {money(
                        trades
                          .filter((x) => x.asset === a)
                          .reduce((sum, x) => sum + x.total, 0),
                      )}{" "}
                      USDT
                    </span>
                  </div>
                ))}
              </div>
            )
          }
          status={timeout ? "超时，展开重试" : "已完成"}
          retry={timeout ? () => fail(false) : undefined}
        />
        {done && (
          <ToolCall
            name="写入汇总文件"
            status="模拟完成"
            parameters={state.target}
            result={"版本 " + state.revision + " 的 5 行模拟结果，未写入磁盘。"}
          />
        )}
      </section>
      {timeout ? (
        <p role="alert">核对未完成。展开「核对资产总额」重试。</p>
      ) : (
        <ActionApproval state={state} dispatch={dispatch} />
      )}
      {state.phase === "pending" && !timeout && (
        <Button
          variant="quiet"
          onClick={(e) => {
            const tool =
              e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(
                ".dk-call button",
              )[1];
            fail(true);
            tool?.focus();
          }}
        >
          模拟核对超时
        </Button>
      )}
      {!!log.length && (
        <Accordion
          items={[
            {
              title: "审批记录（" + log.length + "）",
              body: (
                <ol>
                  {log.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ol>
              ),
            },
          ]}
        />
      )}
    </div>
  );
}
