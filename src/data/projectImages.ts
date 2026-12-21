import type { StaticImageData } from "next/image";

import profileImg from "../../public/profile.jpg";
import salesDashboardImg from "../../public/projects/sales-revenue-dashboard.png";
import salesProductsImg from "../../public/projects/sales-revenue-products.png";
import covidDashboardImg from "../../public/projects/covid-mortality-dashboard.png";
import academicDjangoImg from "../../public/projects/academic-analytics-django.png";
import academicPredictImg from "../../public/projects/academic-analytics-predict.png";
import resoundUiImg from "../../public/projects/resound-music-ui.png";
import skyfleetUiImg from "../../public/projects/skyfleet-ticketing-ui.png";
import wellboostUiImg from "../../public/projects/wellboost-fitness-ui.png";

export const PROFILE_IMAGE: StaticImageData = profileImg;

export const PROJECT_IMAGE_MAP: Record<string, StaticImageData> = {
  "/projects/sales-revenue-dashboard.png": salesDashboardImg,
  "/projects/sales-revenue-products.png": salesProductsImg,
  "/projects/covid-mortality-dashboard.png": covidDashboardImg,
  "/projects/academic-analytics-django.png": academicDjangoImg,
  "/projects/academic-analytics-predict.png": academicPredictImg,
  "/projects/resound-music-ui.png": resoundUiImg,
  "/projects/skyfleet-ticketing-ui.png": skyfleetUiImg,
  "/projects/wellboost-fitness-ui.png": wellboostUiImg,
};
