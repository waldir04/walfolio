import type { ReactElement } from 'react';

import { useMessages } from '@/shared/i18n/locale';
import { Disclosure } from '@/shared/ui/Disclosure';

import type { AchievementView } from '../../../model/presenters';

export type AchievementItemProps = {
  readonly achievement: AchievementView;
};

/** One achievement disclosure. It never closes or shares state with another achievement. */
export const AchievementItem = ({ achievement }: AchievementItemProps): ReactElement => {
  const messages = useMessages();

  return (
    <Disclosure
      id={`achievement-panel-${achievement.id}`}
      label={achievement.title}
      expandLabel={messages.common.viewDetails}
      collapseLabel={messages.common.hideDetails}
      className="ms-(--space-3) border-t border-solid border-border-subtle pt-(--space-3)"
      summary={<h5 className="text-h6 font-heading text-navy-800">{achievement.title}</h5>}
    >
      <p className="text-md text-text-muted">{achievement.description}</p>
    </Disclosure>
  );
};
