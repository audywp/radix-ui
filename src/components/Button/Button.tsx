import { Button, Text } from '@radix-ui/themes';

type TBackground =
  | 'gray'
  | 'gold'
  | 'bronze'
  | 'brown'
  | 'yellow'
  | 'amber'
  | 'orange'
  | 'tomato'
  | 'red'
  | 'ruby'
  | 'crimson'
  | 'pink'
  | 'plum'
  | 'purple'
  | 'violet'
  | 'iris'
  | 'indigo'
  | 'blue'
  | 'cyan'
  | 'teal'
  | 'jade'
  | 'green'
  | 'grass'
  | 'lime'
  | 'mint'
  | 'sky';

interface IButton {
  title: string;
  withIcon?: boolean;
  Icon?: React.ReactElement;
  background?: TBackground;
}

export default function ButtonComponent({ title, withIcon, Icon, background = 'gray' }: IButton) {
  return (
    <Button
      color={background}
      radius='full'
    >
      <Text>{title}</Text>
      {withIcon ? Icon : null}
    </Button>
  );
}
