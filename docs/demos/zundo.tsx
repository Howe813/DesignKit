import { Button } from "@howeg/designkit";
import { useHistory } from "@howeg/designkit/interactions/zundo";
import "@howeg/designkit/styles.css";
export default function Example() {
  const h = useHistory(0, 20);
  return (
    <>
      <output>{h.value} 个图层</output>
      <Button onClick={() => h.set(h.value + 1)}>新增图层</Button>
      <Button disabled={!h.canUndo} onClick={() => h.undo()}>
        撤销
      </Button>
      <Button disabled={!h.canRedo} onClick={() => h.redo()}>
        重做
      </Button>
    </>
  );
}
