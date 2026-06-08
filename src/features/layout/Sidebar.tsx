import { Select, type SelectOption } from "@/components/Select";
import { useTranslation } from "react-i18next";

const LANGUAGE_OPTIONS: SelectOption<string>[] = [
  { value: "en", label: "English" },
  { value: "vi", label: "Tiếng Việt" },
];

export function Sidebar() {
  const { i18n } = useTranslation();

  const handleChangeLanguage = (value: string | null) => {
    if (!value) return;

    i18n.changeLanguage(value);
  };

  return (
    <div className="w-60 bg-black/20 shrink-0">
      <div className="p-4">
        <div className="flex items-center gap-2">
          <label htmlFor="app-language">Language</label>
          <Select
            id="app-language"
            options={LANGUAGE_OPTIONS}
            value={i18n.language}
            onValueChange={handleChangeLanguage}
          />
        </div>
      </div>
    </div>
  );
}
