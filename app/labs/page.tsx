import Link from "next/link";
import { httpServer } from "@/app/lib/httpServer";

export default function Labs() {
  return (
    <div id="wd-labs">
      <h1>Labs</h1>
      Phone Kyaw
      <br />
      <a href="https://github.com/pozo321/webdev-client" id="wd-github">
        GitHub Repository
      </a>
      <br />
      <a href="https://github.com/pozo321/webdev-server" id="wd-server-github">
        Node server repo
      </a>
      <br />
      <a href={httpServer()} id="wd-server-root">
        Deployed server root
      </a>
      <ul>
        <li>
          <Link href="/labs/lab1">Lab 1: HTML Examples</Link>
        </li>
        <li>
          <Link href="/labs/lab2">Lab 2: CSS Basics</Link>
        </li>
        <li>
          <Link href="/labs/lab3">Lab 3: JavaScript Fundamentals</Link>
        </li>
        <li>
          <Link href="/labs/lab4" id="wd-lab4-link">
            Lab 4
          </Link>
        </li>
        <li>
          <Link href="/labs/lab5">Lab 5</Link>
        </li>
        <li>
          <Link href="/labs/lab6">Lab 6</Link>
        </li>
        <li>
          <Link href="/" id="wd-kambaz-link">
            Kambaz
          </Link>
        </li>
      </ul>
    </div>
  );
}
