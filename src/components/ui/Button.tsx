"use client";

import type { MouseEvent, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMotionCapabilities } from "@/hooks/useMotionCapabilities";
import { cn } from "@/utils/cn";
import { scrollToSection } from "@/utils/scroll";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "cyan";
export type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
  scrollTarget?: string;
  magnetic?: boolean;
}

type ButtonAsButton = BaseButtonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsAnchor = BaseButtonProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-[#B91C3B] via-[#E11D48] to-[#FF1744] text-white border border-[#FF647C]/30 shadow-[0_8px_28px_-6px_rgba(255,23,68,0.48)] hover:shadow-[0_12px_36px_-4px_rgba(255,23,68,0.68)] hover:brightness-110",
  secondary:
    "bg-[#171018]/75 backdrop-blur-md text-white border border-[#B91C3B]/35 hover:border-[#FF1744]/65 hover:bg-[#171018]/95 hover:shadow-[0_0_24px_-6px_rgba(255,23,68,0.42)]",
  ghost:
    "bg-transparent text-[#A0A0AA] border border-transparent hover:text-white hover:bg-[#B91C3B]/10 hover:border-[#B91C3B]/25",
  cyan:
    "bg-[#B91C3B]/14 text-[#FF647C] border border-[#FF1744]/35 hover:bg-[#B91C3B]/25 hover:border-[#FF1744]/70 hover:text-white hover:shadow-[0_0_24px_-6px_rgba(255,23,68,0.45)]",
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-xs gap-1.5 rounded-lg",
  md: "h-11 px-5 text-sm gap-2 rounded-xl",
  lg: "h-12 px-6 text-sm sm:text-base gap-2.5 rounded-xl",
};

function omitBaseProps<T extends BaseButtonProps>(props: T) {
  const {
    children,
    variant = "primary",
    size = "md",
    leftIcon,
    rightIcon,
    className,
    scrollTarget,
    magnetic = true,
    ...domProps
  } = props;

  return {
    children,
    variant,
    size,
    leftIcon,
    rightIcon,
    className,
    scrollTarget,
    magnetic,
    domProps,
  };
}

/**
 * Reusable futuristic button with optional subtle magnetic pointer attraction on desktop,
 * smooth section scrolling, and full reduced-motion / touch fallbacks.
 */
export function Button(props: ButtonProps) {
  const router = useRouter();
  const { enableRichEffects } = useMotionCapabilities();
  const {
    children,
    variant,
    size,
    leftIcon,
    rightIcon,
    className,
    scrollTarget,
    magnetic,
  } = omitBaseProps(props);

  const allowMagnetic = enableRichEffects && magnetic && variant !== "ghost";

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 280, damping: 22, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 280, damping: 22, mass: 0.4 });

  const handleMagneticMove = (e: MouseEvent<HTMLElement>) => {
    if (!allowMagnetic) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    rawX.set(dx * 5);
    rawY.set(dy * 4);
  };

  const resetMagnetic = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const classes = cn(
    "group relative inline-flex items-center justify-center font-medium tracking-wide",
    "transition-[background-color,border-color,box-shadow,filter] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
    "active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none",
    VARIANT_STYLES[variant],
    SIZE_STYLES[size],
    className
  );

  const content = (
    <>
      {leftIcon && (
        <span className="inline-flex shrink-0 transition-transform duration-300 group-hover:-translate-x-0.5">
          {leftIcon}
        </span>
      )}
      <span>{children}</span>
      {rightIcon && (
        <span className="inline-flex shrink-0 transition-transform duration-300 group-hover:translate-x-0.5">
          {rightIcon}
        </span>
      )}
    </>
  );

  if (props.href !== undefined) {
    const { domProps } = omitBaseProps(props);
    const { href, onClick, onMouseMove, onMouseLeave, ...anchorRest } = domProps;

    const handleAnchorClick = (e: MouseEvent<HTMLAnchorElement>) => {
      if ((href.startsWith("#") || href.startsWith("/#")) && scrollToSection(href)) {
        e.preventDefault();
      }
      onClick?.(e);
    };

    const element = (
      <a
        href={href}
        onClick={handleAnchorClick}
        onMouseMove={(e) => {
          handleMagneticMove(e);
          onMouseMove?.(e);
        }}
        onMouseLeave={(e) => {
          resetMagnetic();
          onMouseLeave?.(e);
        }}
        className={classes}
        {...anchorRest}
      >
        {content}
      </a>
    );

    return allowMagnetic ? (
      <motion.span
        style={{ x: springX, y: springY }}
        className="inline-flex will-change-transform"
      >
        {element}
      </motion.span>
    ) : (
      element
    );
  }

  const { domProps } = omitBaseProps(props);
  const { type = "button", onClick, onMouseMove, onMouseLeave, ...buttonRest } = domProps;

  const handleButtonClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (scrollTarget && !scrollToSection(scrollTarget)) {
      router.push(`/#${scrollTarget.replace(/^\/?#/, "")}`);
    }
    onClick?.(e);
  };

  const buttonEl = (
    <button
      type={type}
      onClick={handleButtonClick}
      onMouseMove={(e) => {
        handleMagneticMove(e);
        onMouseMove?.(e);
      }}
      onMouseLeave={(e) => {
        resetMagnetic();
        onMouseLeave?.(e);
      }}
      className={classes}
      {...buttonRest}
    >
      {content}
    </button>
  );

  return allowMagnetic ? (
    <motion.span
      style={{ x: springX, y: springY }}
      className="inline-flex will-change-transform"
    >
      {buttonEl}
    </motion.span>
  ) : (
    buttonEl
  );
}
