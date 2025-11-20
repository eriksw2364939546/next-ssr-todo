import { cookies } from "next/headers";
import Link from "next/link";
import "./Header.scss";

export default async function Header() {
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token");
    const isAuthenticated = !!token;

    return (
        <header className="main-header" id="header">
            <div className="container">
                <div className="header-elements row">
                    <div className="header__logo header-item">
                        <Link href="/">
                            Platform Todo
                        </Link>
                    </div>

                    <nav className="navigate header-item">
                        <div className="nav__links row">
                            {isAuthenticated ? (
                                <Link href="/dashboard" className="profile-btn">
                                    Профиль
                                </Link>
                            ) : (
                                <>
                                    <Link href="/register">Register</Link>
                                    <Link href="/login">Login</Link>
                                </>
                            )}
                        </div>
                    </nav>
                </div>
            </div>
        </header>
    );
}