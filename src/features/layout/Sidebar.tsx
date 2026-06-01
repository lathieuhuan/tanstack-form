import { Select, type SelectOption } from "@/components/Select";
import { useTranslation } from "react-i18next";

const LANGUAGE_OPTIONS = [
  { value: "en", label: "English" },
  { value: "vi", label: "Tiếng Việt" },
] as const satisfies SelectOption<string>[];

export function Sidebar() {
  const { i18n } = useTranslation();

  const handleChangeLanguage = (language: string) => {
    i18n.changeLanguage(language);
  };

  return (
    <div className="w-60 bg-black/20 shrink-0">
      <div className="p-4">
        <div className="flex items-center gap-2">
          <label htmlFor="app-language">Language</label>
          <Select
            id="app-language"
            className="w-full"
            options={LANGUAGE_OPTIONS}
            value={i18n.language}
            onChange={handleChangeLanguage}
          />
        </div>
      </div>
    </div>
  );
}
