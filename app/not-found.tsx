import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-wrap">
      <div className="not-found-card">
        <span className="eyebrow">404</span>
        <h1>Страница не найдена</h1>
        <p>
          Возможно, ссылка устарела или в адресе опечатка. Вернитесь на главную
          страницу портфолио.
        </p>
        <Link href="/" className="btn btn-primary">
          На главную →
        </Link>
      </div>
    </main>
  );
}
