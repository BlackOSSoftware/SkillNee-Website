import { redirect } from 'next/navigation';
import { studentLoginUrl } from '@/lib/auth';

export default function LoginPage() {
  redirect(studentLoginUrl);
}
