import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "../i18n";
import usePageTitle from "../hooks/usePageTitle";
import HeroSection from "../Components/global/HeroSection";

const NotFoundPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  usePageTitle(t("notFound.title"));

  return (
    <main className="not-found-page">
      <HeroSection
        title={t("notFound.title")}
        subtitle={t("notFound.subtitle")}
        description={t("notFound.description")}
        buttonText={t("notFound.buttonText")}
        onButtonClick={() => navigate("/")}
      />
    </main>
  );
};

export default NotFoundPage;
