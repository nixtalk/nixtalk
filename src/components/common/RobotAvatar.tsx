import React from 'react';
import { AnimatedNixRobot, RobotState } from '../learning/AnimatedNixRobot';

export interface RobotAvatarProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  isSpeaking?: boolean;
  state?: RobotState;
}

export const RobotAvatar: React.FC<RobotAvatarProps> = ({
  size = 'md',
  isSpeaking = false,
  state,
}) => {
  const activeState: RobotState = state || (isSpeaking ? 'speaking' : 'idle');
  return <AnimatedNixRobot size={size} state={activeState} interactive={false} />;
};
