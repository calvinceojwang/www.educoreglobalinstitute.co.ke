import { Layout } from "@/components/layout/Layout";
import { Hero } from "@/components/home/Hero";
import { FeaturedCourses } from "@/components/home/FeaturedCourses";
import { Categories } from "@/components/home/Categories";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { CTA } from "@/components/home/CTA";
import { HomeStructure } from "@/components/home/HomeStructure";
import { UpcomingTrainingCalendar } from "@/components/home/UpcomingTrainingCalendar";
import { LiveChatSupport } from "@/components/home/LiveChatSupport";

const Index = () => {
  return (
    <Layout>
      <Hero />
      <HomeStructure />
      <Categories />
      <FeaturedCourses />
      <WhyChooseUs />
      <UpcomingTrainingCalendar />
      <CTA />
      <LiveChatSupport />
    </Layout>
  );
};

export default Index;
