import { redirect } from 'next/navigation';
import { studentRegisterUrl } from '@/lib/auth';

export default function RegisterPage() {
  redirect(studentRegisterUrl);
}
