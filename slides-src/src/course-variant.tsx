import type { ReactNode } from 'react';

export type CourseVariant = 'math' | 'backprop';
export const COURSE_VARIANT: CourseVariant = import.meta.env.VITE_COURSE_VARIANT ?? 'math';

type InProps = {
    v: CourseVariant | CourseVariant[];
    children: ReactNode;
};

export default function In({ v, children }: InProps) {
    const listOfVariants = Array.isArray(v) ? v : [v];
    return listOfVariants.includes(COURSE_VARIANT) ? <>{children}</> : null;
}
