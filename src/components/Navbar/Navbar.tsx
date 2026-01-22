import { Button, Flex, Text } from '@radix-ui/themes';
import { BiSolidTv } from 'react-icons/bi';
import { CiSearch, CiMenuBurger } from 'react-icons/ci';
import { RiCloseLargeFill } from 'react-icons/ri';
import { Menubar } from 'radix-ui';
import { useState } from 'react';

export default function Navbar() {
  const [openMenuBar, setOpenMenuBar] = useState<boolean>(false);

  const onOpenMenuBar = (value: string) => {
    if (value) {
      setOpenMenuBar(true);
    } else {
      setOpenMenuBar(false);
    }
  };

  return (
    <nav className='fixed w-screen'>
      <Flex justify={'between'}>
        <Flex
          align={'center'}
          gap={'2'}
        >
          <BiSolidTv className='text-white text-3xl' />
          <Text
            size={'4'}
            weight={'bold'}
          >
            Movie
          </Text>
        </Flex>

        <Flex
          align={'center'}
          gap={'6'}
        >
          {openMenuBar ? null : <CiSearch className='text-white text-3xl' />}
          <Menubar.Root onValueChange={onOpenMenuBar}>
            <Menubar.Menu>
              <Menubar.Trigger>
                {openMenuBar ? (
                  <RiCloseLargeFill className='text-white text-3xl' />
                ) : (
                  <CiMenuBurger className='text-white text-3xl' />
                )}
              </Menubar.Trigger>
              <Menubar.Portal>
                <Menubar.Content className='h-screen w-screen bg-black text-white p-4'>
                  <Menubar.Item className='mb-4'>
                    <Button>
                      <Text weight={'bold'}>Home</Text>
                    </Button>
                  </Menubar.Item>
                  <Menubar.Item>
                    <Button>
                      <Text weight={'bold'}>Favorites</Text>
                    </Button>
                  </Menubar.Item>
                </Menubar.Content>
              </Menubar.Portal>
            </Menubar.Menu>
          </Menubar.Root>
        </Flex>
      </Flex>
    </nav>
  );
}
