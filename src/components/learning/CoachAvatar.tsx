import React from 'react';
import { AnimatedNixRobot, RobotState, RobotPersonality } from './AnimatedNixRobot';

interface CoachAvatarProps {
  state: RobotState;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  personality?: RobotPersonality;
  bubbleMessage?: string | null;
  className?: string;
}

export const CoachAvatar: React.FC<CoachAvatarProps> = ({
  state = 'idle',
  size = 'lg',
  personality = 'enthusiastic',
  bubbleMessage,
  className = '',
}) => {
  return (
    <AnimatedNixRobot
      state={state}
      size={size}
      personality={personality}
      bubbleMessage={bubbleMessage}
      className={className}
    />
  );
};

