import ConnectionStatus from "./intermediates/6-2-1-Connection";
import Lab6Todos from "./intermediates/6-2-5-Todos";
import Lab6Users from "./intermediates/6-2-6-Users";

export default function Lab6() {
  return (
    <div id="wd-lab6">
      <h2>Lab 6</h2>
      <ConnectionStatus />
      <Lab6Todos />
      <Lab6Users />
    </div>
  );
}
