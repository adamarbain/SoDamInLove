'use client';

import { dummyInvitation } from '@/data/invitation';
import type { InvitationData } from '@/data/invitation';

interface UseInvitationOptions {
  data?: InvitationData;
}

export function useInvitation(options: UseInvitationOptions = {}): InvitationData {
  return options.data ?? dummyInvitation;
}
