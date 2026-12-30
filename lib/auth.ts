import { env } from './env';

/** Student dashboard auth pages — website has no local login/signup UI. */
export const studentLoginUrl = `${env.studentAppUrl}/login`;
export const studentRegisterUrl = `${env.studentAppUrl}/register`;

/** Student dashboard course page — where checkout/learning happens. */
export const studentCourseUrl = (slug: string) => `${env.studentAppUrl}/courses/${slug}`;
