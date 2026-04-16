import {
  Globe2,
  MapPin,
  Menu,
  MoonStar,
  SunMedium
} from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { usePreferences } from "../../context/PreferencesContext";

const navLinkClasses = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm font-semibold transition ${
    isActive
      ? "bg-ink text-white dark:bg-white dark:text-slate-900"
      : "text-slate-600 hover:bg-white/70 dark:text-slate-300 dark:hover:bg-white/10"
  }`;

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const { language, setLanguage, location, setLocation, locations, theme, setTheme, t } =
    usePreferences();

  const areas = useMemo(
    () => locations.filter((item) => item.city === location.city),
    [location.city, locations]
  );

  return (
    <header className="section-shell sticky top-0 z-40 pt-4">
      <div className="glass-card rounded-[28px] px-4 py-3 shadow-halo">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-coral to-ember font-display text-lg font-bold text-white shadow-soft">
                N
              </div>
              <div>
                <p className="font-display text-lg font-bold tracking-tight">
                  NammaServe
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Hyperlocal service booking
                </p>
              </div>
            </Link>

            <div className="hidden items-center gap-2 rounded-full bg-slate-100/80 px-3 py-2 dark:bg-white/5 lg:flex">
              <MapPin size={16} className="text-coral" />
              <select
                value={location.city}
                onChange={(event) => {
                  const next = locations.find((item) => item.city === event.target.value);
                  if (next) setLocation(next);
                }}
                className="bg-transparent text-sm font-semibold outline-none"
              >
                {[...new Set(locations.map((item) => item.city))].map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
              <select
                value={location.area}
                onChange={(event) => {
                  const next = areas.find((item) => item.area === event.target.value);
                  if (next) setLocation(next);
                }}
                className="bg-transparent text-sm outline-none"
              >
                {areas.map((area) => (
                  <option key={area.area} value={area.area}>
                    {area.area}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            <NavLink to="/services" className={navLinkClasses}>
              {t("nav.services")}
            </NavLink>
            {user?.role === "USER" && (
              <NavLink to="/dashboard" className={navLinkClasses}>
                {t("nav.bookings")}
              </NavLink>
            )}
            {user?.role === "PROVIDER" && (
              <NavLink to="/provider/dashboard" className={navLinkClasses}>
                {t("nav.provider")}
              </NavLink>
            )}
            {(user?.role === "ADMIN" || user?.role === "SUPER_ADMIN") && (
              <NavLink to="/admin" className={navLinkClasses}>
                {t("nav.admin")}
              </NavLink>
            )}
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={() => setLanguage(language === "EN" ? "TA" : "EN")}
              className="pill"
            >
              <Globe2 size={16} />
              {language === "EN" ? "தமிழ்" : "English"}
            </button>
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="pill"
            >
              {theme === "dark" ? <SunMedium size={16} /> : <MoonStar size={16} />}
            </button>
            {isAuthenticated ? (
              <>
                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      user.role === "PROVIDER"
                        ? "/provider/dashboard"
                        : user.role === "USER"
                          ? "/dashboard"
                          : "/admin"
                    )
                  }
                  className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white dark:bg-white dark:text-slate-900"
                >
                  {user.name?.split(" ")[0]}
                </button>
                <button
                  type="button"
                  onClick={logout}
                  className="rounded-full border border-ink/10 px-5 py-2.5 text-sm font-semibold dark:border-white/15"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/auth"
                className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white dark:bg-white dark:text-slate-900"
              >
                {t("nav.login")}
              </Link>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 dark:bg-white/10 lg:hidden"
          >
            <Menu size={18} />
          </button>
        </div>

        {menuOpen && (
          <div className="mt-4 grid gap-3 border-t border-ink/10 pt-4 dark:border-white/10 lg:hidden">
            <div className="grid gap-2 sm:grid-cols-2">
              <select
                value={location.city}
                onChange={(event) => {
                  const next = locations.find((item) => item.city === event.target.value);
                  if (next) setLocation(next);
                }}
                className="rounded-2xl border border-ink/10 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5"
              >
                {[...new Set(locations.map((item) => item.city))].map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
              <select
                value={location.area}
                onChange={(event) => {
                  const next = areas.find((item) => item.area === event.target.value);
                  if (next) setLocation(next);
                }}
                className="rounded-2xl border border-ink/10 bg-white px-4 py-3 dark:border-white/10 dark:bg-white/5"
              >
                {areas.map((area) => (
                  <option key={area.area} value={area.area}>
                    {area.area}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-2">
              <NavLink to="/services" className={navLinkClasses}>
                {t("nav.services")}
              </NavLink>
              {user?.role === "USER" && (
                <NavLink to="/dashboard" className={navLinkClasses}>
                  {t("nav.bookings")}
                </NavLink>
              )}
              {user?.role === "PROVIDER" && (
                <NavLink to="/provider/dashboard" className={navLinkClasses}>
                  {t("nav.provider")}
                </NavLink>
              )}
              {(user?.role === "ADMIN" || user?.role === "SUPER_ADMIN") && (
                <NavLink to="/admin" className={navLinkClasses}>
                  {t("nav.admin")}
                </NavLink>
              )}
            </div>

            <div className="grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setLanguage(language === "EN" ? "TA" : "EN")}
                className="pill justify-center"
              >
                <Globe2 size={16} />
                {language === "EN" ? "தமிழ்" : "English"}
              </button>
              <button
                type="button"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="pill justify-center"
              >
                {theme === "dark" ? <SunMedium size={16} /> : <MoonStar size={16} />}
                {theme === "dark" ? "Light mode" : "Dark mode"}
              </button>
            </div>

            {isAuthenticated ? (
              <div className="grid gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() =>
                    navigate(
                      user.role === "PROVIDER"
                        ? "/provider/dashboard"
                        : user.role === "USER"
                          ? "/dashboard"
                          : "/admin"
                    )
                  }
                  className="rounded-2xl bg-ink px-4 py-3 font-semibold text-white dark:bg-white dark:text-slate-900"
                >
                  Open dashboard
                </button>
                <button
                  type="button"
                  onClick={logout}
                  className="rounded-2xl border border-ink/10 px-4 py-3 font-semibold dark:border-white/10"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link
                to="/auth"
                className="rounded-2xl bg-ink px-4 py-3 text-center font-semibold text-white dark:bg-white dark:text-slate-900"
              >
                {t("nav.login")}
              </Link>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;

