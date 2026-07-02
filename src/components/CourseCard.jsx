import { BookOpen, Layers, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  formatCurrency,
  getLessonCount,
  getProgressValue,
} from "../utils/formatters";

export default function CourseCard({ course, showProgress = false }) {
  const navigate = useNavigate();

  const progress = getProgressValue(course);
  const lessons = getLessonCount(course);

  return (
    <article className="group overflow-hidden rounded-[28px] border border-white/20 bg-white/80 shadow-soft backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-glass dark:border-white/10 dark:bg-slate-950/70">
      {course?.thumbnail ? (
        <img
          src={course.thumbnail}
          alt={course?.title || "Course thumbnail"}
          className="h-48 w-full object-cover"
        />
      ) : (
        <div className="flex h-48 items-center justify-center bg-brand-gradient p-6 text-white">
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
              <Sparkles size={26} />
            </div>

            <p className="text-lg font-semibold">
              Innovexa Learning
            </p>

            <p className="mt-1 text-sm text-white/80">
              Thumbnail unavailable
            </p>
          </div>
        </div>
      )}

      <div className="space-y-5 p-5">
        <div className="flex items-center justify-between gap-4">
          <span className="rounded-full bg-brand-blue/10 px-3 py-1 text-xs font-semibold text-brand-blue dark:bg-brand-blue/20 dark:text-blue-200">
            {course?.category || "General"}
          </span>

          <span className="text-sm font-semibold text-brand-pink">
            {formatCurrency(course?.price)}
          </span>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
            {course?.title || "Untitled course"}
          </h3>

          <p className="mt-2 line-clamp-3 text-sm text-slate-600 dark:text-slate-300">
            {course?.description ||
              "Course description is not available."}
          </p>
        </div>

        <div className="flex flex-wrap gap-3 text-sm text-slate-500 dark:text-slate-300">
          <span className="inline-flex items-center gap-2">
            <Layers size={16} />
            {lessons} lessons
          </span>

          <span className="inline-flex items-center gap-2">
            <BookOpen size={16} />
            {course?.instructor?.name || "Expert instructor"}
          </span>
        </div>

        {showProgress && (
          <div>
            <div className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>

            <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-2 rounded-full bg-brand-gradient"
                style={{
                  width: `${progress}%`,
                }}
              />
            </div>
          </div>
        )}

        <button
          onClick={() =>
            navigate(`/courses/${course?._id || course?.id}`)
          }
          className="inline-flex w-full items-center justify-center rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-purple dark:bg-white dark:text-slate-950 dark:hover:bg-brand-pink dark:hover:text-white"
        >
          View Course
        </button>
      </div>
    </article>
  );
}