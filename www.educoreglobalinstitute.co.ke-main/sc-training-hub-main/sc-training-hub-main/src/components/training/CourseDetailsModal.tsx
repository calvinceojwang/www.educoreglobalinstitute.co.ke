import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, Clock, Users, CheckCircle, Award, BookOpen, Target, Signal, History, TrendingUp, Quote, CalendarDays, MapPin } from "lucide-react";
import { BookingModal } from "./BookingModal";
import { getCourseDescription } from "@/data/courseDescriptions";
import { getTestimonialsForCategory } from "@/data/testimonials";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { formatRating } from "@/lib/utils";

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
  sessionStartDate?: string;
  sessionEndDate?: string;
  seatAvailability?: number;
  trainingMode?: "In-Person" | "Virtual" | "Hybrid";
}

interface CourseDetailsModalProps {
  course: Course;
  isOpen: boolean;
  onClose: () => void;
}

export function CourseDetailsModal({ course, isOpen, onClose }: CourseDetailsModalProps) {
  const [showBooking, setShowBooking] = useState(false);

  const courseInfo = getCourseDescription(course.title);
  const testimonials = getTestimonialsForCategory(course.category);

  const handleBookNow = () => {
    setShowBooking(true);
  };

  const handleBookingClose = () => {
    setShowBooking(false);
    onClose();
  };

  return (
    <>
      <Dialog open={isOpen && !showBooking} onOpenChange={(open) => !open && onClose()}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl">{course.title}</DialogTitle>
          </DialogHeader>

          {/* Course Image and Basic Info */}
          <div className="relative aspect-[3/1] rounded-xl overflow-hidden mb-6">
            <img
              src={course.image}
              alt={course.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-3 left-3 flex gap-2">
              <Badge variant="secondary" className="bg-card/90 backdrop-blur-sm text-xs">
                {course.category}
              </Badge>
              {course.level && (
                <Badge 
                  variant="secondary" 
                  className={`backdrop-blur-sm text-xs flex items-center gap-1 ${
                    course.level === "Advanced" 
                      ? "bg-primary/90 text-primary-foreground" 
                      : "bg-accent/90 text-accent-foreground"
                  }`}
                >
                  <Signal className="w-3 h-3" />
                  {course.level}
                </Badge>
              )}
            </div>
            {course.certification && (
              <div className="absolute bottom-3 left-3">
                <Badge className="bg-amber-500 text-white border-0 flex items-center gap-1">
                  <Award className="w-3 h-3" />
                  {course.certification}
                </Badge>
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-lg">
              <Clock className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">{course.duration}</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-lg">
              <Users className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">{course.students.toLocaleString()} students</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-lg">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="text-sm font-medium">{formatRating(course.rating)} rating</span>
            </div>
            {course.trainer && (
              <div className="flex items-center gap-2 px-4 py-2 bg-green-100 rounded-lg">
                <Users className="w-4 h-4 text-green-700" />
                <span className="text-sm font-medium text-green-700">Trainer: {course.trainer}</span>
              </div>
            )}
          </div>

          {/* Course Overview */}
          {(course.sessionStartDate || course.sessionEndDate || course.seatAvailability || course.trainingMode) && (
            <div className="mb-6 rounded-xl border border-border bg-muted/30 p-4">
              <h3 className="font-semibold text-lg mb-3">Session Details</h3>
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                {(course.sessionStartDate || course.sessionEndDate) && (
                  <div className="flex items-center gap-2">
                    <CalendarDays className="w-4 h-4 text-primary" />
                    <span>
                      {course.sessionStartDate || "-"} to {course.sessionEndDate || "-"}
                    </span>
                  </div>
                )}
                {typeof course.seatAvailability === "number" && (
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-primary" />
                    <span>{course.seatAvailability} seats available</span>
                  </div>
                )}
                {course.trainingMode && (
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{course.trainingMode}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Course Overview */}
          <div className="mb-6">
            <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              Course Overview
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {courseInfo.description}
            </p>
          </div>

          {/* History & Background */}
          <div className="mb-6 bg-muted/50 rounded-xl p-4">
            <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
              <History className="w-5 h-5 text-primary" />
              Background & Industry Relevance
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {courseInfo.history}
            </p>
          </div>

          {/* Key Benefits */}
          <div className="mb-6">
            <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Why Take This Course
            </h3>
            <ul className="space-y-2">
              {courseInfo.benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-muted-foreground">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* What You'll Learn */}
          <div className="mb-6">
            <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              What You'll Learn
            </h3>
            <ul className="grid sm:grid-cols-2 gap-3">
              {courseInfo.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Learning Outcomes */}
          <div className="mb-6">
            <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
              <Award className="w-5 h-5 text-primary" />
              What You'll Achieve
            </h3>
            <ul className="space-y-2">
              {courseInfo.outcomes.map((outcome, index) => (
                <li key={index} className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-sm font-medium">{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Student Testimonials */}
          {testimonials.length > 0 && (
            <div className="mb-6 bg-gradient-to-br from-primary/5 to-accent/5 rounded-xl p-5">
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <Quote className="w-5 h-5 text-primary" />
                What Our Students Say
              </h3>
              <div className="space-y-4">
                {testimonials.slice(0, 2).map((testimonial) => (
                  <div key={testimonial.id} className="bg-card rounded-lg p-4 shadow-sm">
                    <div className="flex items-start gap-3">
                      <Avatar className="w-10 h-10 border-2 border-primary/20">
                        <AvatarImage src={testimonial.avatar} alt={testimonial.studentName} />
                        <AvatarFallback>{testimonial.studentName.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-sm">{testimonial.studentName}</span>
                          <div className="flex items-center gap-0.5">
                            {[...Array(testimonial.rating)].map((_, i) => (
                              <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                            ))}
                          </div>
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">
                          {testimonial.role} at {testimonial.company}
                        </p>
                        <p className="text-sm text-muted-foreground italic">
                          "{testimonial.quote}"
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Price and Book Now */}
          <div className="flex items-center justify-between pt-6 border-t border-border">
            <div>
              <p className="text-sm text-muted-foreground">Course Investment</p>
              <p className="text-2xl font-bold text-primary">
                KES {course.price.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground">Includes all materials & certificate</p>
            </div>
            <Button
              onClick={handleBookNow}
              size="lg"
              className="hero-gradient border-0 hover:opacity-90 px-8"
            >
              Book Now
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Booking Modal */}
      <BookingModal
        course={course}
        isOpen={showBooking}
        onClose={handleBookingClose}
      />
    </>
  );
}
