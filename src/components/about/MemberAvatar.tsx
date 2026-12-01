import Image from 'next/image';
import type { TeamMember } from '@/data/team';

export default function MemberAvatar({ member, size = 'md' }: { member: TeamMember; size?: 'md' | 'lg' | 'xl' }) {
  return (
    <span className={`avatar avatar--${size} avatar--tone${member.tone}`} aria-hidden="true">
      {member.photo ? (
        <Image src={member.photo} alt="" width={160} height={160} sizes={size === 'md' ? '44px' : '120px'} />
      ) : (
        member.initials
      )}
    </span>
  );
}
