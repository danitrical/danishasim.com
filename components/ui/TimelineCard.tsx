import GlassCard from "./GlassCard";
import Heading from "./Heading";

interface TimelineCardProps {
  title: string;
  titleLink?: string;
  subtitle?: string;
  subtitleLink?: string;
  period?: string;
  description?: string;
  location?: string;
  icon?: string;
  flag?: string;
}

export default function TimelineCard({
  title,
  titleLink,
  subtitle,
  subtitleLink,
  period,
  description,
  location,
  icon,
  flag,
}: TimelineCardProps) {
  const linkClass =
    "inline-flex items-center gap-1 transition-all duration-300 ease-out hover:text-purple-300 hover:translate-x-1 hover:drop-shadow-[0_0_10px_rgba(34,211,238,0.45)]";

  return (
    <GlassCard className="p-4 sm:p-6 md:p-8 flex flex-col gap-3">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 sm:gap-0">
        <div className="flex items-center gap-2">
          {icon && (
            <img src={icon} alt={title} className="w-8 h-8 rounded sm:w-10 sm:h-10 object-contain" />
          )}
          <Heading size="h4" className="text-lg sm:text-xl md:text-2xl font-semibold">
            {titleLink ? (
              <a
                href={titleLink}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {title}
              </a>
            ) : (
              title
            )}
          </Heading>
        </div>
        {period && (
          <span className="text-gray-400 text-sm sm:text-base">{period}</span>
        )}
      </div>

      {subtitle && (
        <p className="text-gray-300 text-sm sm:text-base">
          {subtitleLink ? (
            <a
              href={subtitleLink}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {subtitle}
            </a>
          ) : (
            subtitle
          )}
        </p>
      )}

      {location && (
        <div className="flex items-center gap-2 text-gray-400 text-sm sm:text-base">
          <Heading size="h5">
            {flag || ''}
          </Heading>
          <span>{location}</span>
        </div>
      )}

      {description && (
        <p className="text-gray-400 text-sm sm:text-base wrap-break-words">{description}</p>
      )}
    </GlassCard>
  );
}
