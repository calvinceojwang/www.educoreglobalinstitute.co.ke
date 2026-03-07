import { useEffect, useState } from "react";
import { Star, Clock, Users, Signal, Award } from "lucide-react";
import { cn, formatRating } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { CourseDetailsModal } from "./CourseDetailsModal";

interface Course {
  id: string;
  title: string;
  category: string;
  duration: string;
  price: number;
  image: string;
  rating: number;
  students: number;
  description?: string;
  level?: string;
  certification?: string;
  trainer?: string;
}

interface CourseCardProps {
  course: Course;
  className?: string;
}

export function CourseCard({ course, className }: CourseCardProps) {
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [imageSrc, setImageSrc] = useState(course.image);
  const fallbackDescription = `Practical ${course.category.toLowerCase()} training designed for real-world application and career growth.`;
  const fallbackImage = "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop";

  useEffect(() => {
    setImageSrc(course.image);
  }, [course.image]);

  return (
    <>
      <div
        className={cn(
          "group bg-white rounded-lg overflow-hidden border border-slate-200/80 shadow-[0_1px_2px_rgba(2,6,23,0.05)] hover:shadow-[0_4px_12px_rgba(2,6,23,0.08)] transition-shadow duration-200 cursor-pointer h-full flex flex-col min-w-0",
          className
        )}
        onClick={() => setIsDetailsOpen(true)}
      >
        {/* Image */}
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={imageSrc}
            alt={course.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            onError={() => setImageSrc(fallbackImage)}
          />
          <div className="absolute top-1.5 left-1.5">
            <span className="px-1.5 py-0.5 rounded-full bg-white/95 text-[9px] sm:text-[10px] font-medium text-slate-700">
              {course.category}
            </span>
          </div>
          {course.level && (
            <div className="absolute top-1.5 right-1.5">
              <span className={cn(
                "px-1.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-medium flex items-center gap-0.5",
                course.level === "Advanced" 
                  ? "bg-[#0B1F3A] text-white"
                  : "bg-[#F4C542] text-[#0B1F3A]"
              )}>
                <Signal className="w-2 h-2" />
                {course.level}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-3 sm:p-3.5 flex flex-col flex-1">
          {course.certification && (
            <div className="flex items-center gap-1 text-[9px] sm:text-[10px] text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded mb-1 w-fit">
              <Award className="w-2.5 h-2.5" />
              {course.certification}
            </div>
          )}
          {course.trainer && (
            <div className="text-[9px] sm:text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded mb-1 w-fit">
              Trainer: {course.trainer}
            </div>
          )}
          <h3 className="font-semibold text-sm sm:text-base text-[#0B1F3A] mb-1.5 line-clamp-2 leading-snug break-words">
            {course.title}
          </h3>
          <p className="text-xs text-[#475569] leading-5 mb-2 line-clamp-2">
            {course.description || fallbackDescription}
          </p>

          <div className="flex items-center gap-2 text-[11px] sm:text-xs text-slate-600 mb-2">
            <div className="flex items-center gap-0.5">
              <Clock className="w-3 h-3" />
              {course.duration}
            </div>
            <div className="flex items-center gap-0.5">
              <Users className="w-3 h-3" />
              {course.students.toLocaleString()}
            </div>
          </div>

          <div className="flex items-center justify-between gap-1.5 pt-1.5 border-t border-slate-200/80 mt-auto">
            <div className="flex items-center gap-0.5 flex-shrink-0">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="text-xs font-semibold text-[#0B1F3A]">{formatRating(course.rating)}</span>
            </div>
            <Button 
              onClick={(e) => {
                e.stopPropagation();
                setIsDetailsOpen(true);
              }}
              size="sm"
              className="hero-gradient border-0 hover:opacity-90 text-[11px] h-7 px-2.5 transition-opacity whitespace-nowrap"
            >
              View
            </Button>
          </div>
        </div>
      </div>

      <CourseDetailsModal
        course={course}
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
      />
    </>
  );
}
