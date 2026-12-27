import React, { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { Button, Field, Dialog, Toast } from "@howeg/designkit";
import "@howeg/designkit/styles.css";
type Note = { text: string; undo?: () => void };
const Context = React.createContext((note: Note) => {});
function param(name: string) {
  return new URL(location.href).searchParams.get(name) || "";
}
function replace(key: string, v: string) {
  const url = new URL(location.href);
  if (v) url.searchParams.set(key, v);
  else url.searchParams.delete(key);
  if (location.protocol !== "file:") history.replaceState(null, "", url);
}
const storage = {
  read<T>(key: string, fallback: T): T {
    try {
      return (
        JSON.parse(localStorage.getItem("dk:" + key) ?? "null") ?? fallback
      );
    } catch {
      return fallback;
    }
  },
  save(key: string, value: unknown) {
    try {
      localStorage.setItem("dk:" + key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },
};
function View() {
  const [projects, set] = useState<string[]>(storage.read("projects", [])),
    [name, edit] = useState(storage.read("draft", "")),
    [open, show] = useState(false),
    [step, next] = useState(false),
    [dirty, touch] = useState(false),
    [failed, fail] = useState(false),
    [query, filter] = useState(param("project"));
  const notify = React.useContext(Context),
    clean = name.trim(),
    error = !clean
      ? "请输入名称"
      : projects.some((x) => x.toLowerCase() === clean.toLowerCase())
        ? "这个名称已被使用"
        : "";
  function save(items: string[]) {
    if (!storage.save("projects", items)) {
      fail(true);
      notify({ text: "浏览器存储不可用" });
      return false;
    }
    set(items);
    return true;
  }
  function draft(v: string) {
    edit(v);
    fail(!storage.save("draft", v));
  }
  const visible = projects.filter((x) =>
    x.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <style>{`.stack{display:grid;gap:1rem}`}</style>
      <div className="dk-row">
        <h2>本机项目（{projects.length}）</h2>
        <Button
          variant="primary"
          onClick={() => {
            show(true);
            next(false);
            touch(false);
          }}
        >
          <Plus />
          {name ? "继续创建" : "新建项目"}
        </Button>
      </div>
      <Field
        label="查找项目"
        type="search"
        value={query}
        onChange={(e) => {
          filter(e.target.value);
          replace("project", e.target.value);
        }}
      />
      {!visible.length ? (
        <p>{projects.length ? "没有匹配的项目" : "尚未创建项目"}</p>
      ) : (
        visible.map((x) => (
          <div className="dk-row" key={x}>
            <strong>{x}</strong>
            <Button
              onClick={() => {
                if (save(projects.filter((v) => v !== x)))
                  notify({ text: "已移除 " + x, undo: () => save(projects) });
              }}
            >
              移除
            </Button>
          </div>
        ))
      )}
      <Dialog
        title={step ? "确认项目" : "新建项目"}
        open={open}
        onClose={() => show(false)}
      >
        <form
          className="stack"
          onSubmit={(e) => {
            e.preventDefault();
            touch(true);
            if (error) return;
            if (!step) return next(true);
            if (save([clean, ...projects])) {
              draft("");
              show(false);
              filter("");
              replace("project", "");
              notify({
                text: "已创建 " + clean,
                undo: () => {
                  save(projects);
                  draft(clean);
                },
              });
            }
          }}
        >
          {failed && (
            <p role="alert" className="dk-error">
              本地保存失败，请检查浏览器存储权限。
            </p>
          )}
          {step ? (
            <p>将「{clean}」保存到此浏览器。</p>
          ) : (
            <Field
              label="项目名称"
              autoFocus
              maxLength={48}
              value={name}
              onChange={(e) => draft(e.target.value)}
              onBlur={() => touch(true)}
              error={dirty ? error : ""}
              hint="关闭后保留草稿"
            />
          )}
          <div className="dk-row">
            <Button onClick={() => (step ? next(false) : show(false))}>
              {step ? "返回" : "取消"}
            </Button>
            <Button variant="primary" type="submit">
              {step ? "创建" : "下一步"}
            </Button>
          </div>
        </form>
      </Dialog>
    </>
  );
}

export default function Example() {
  const [note, set] = useState<Note>();
  return (
    <Context.Provider value={set}>
      <View />
      {note && (
        <Toast key={note.text} undo={note.undo} dismiss={() => set(undefined)}>
          {note.text}
        </Toast>
      )}
    </Context.Provider>
  );
}
