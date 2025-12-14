import { useState } from 'react';
import { useQuery } from '../hooks/use-query';
import { getUsers } from '@/dal/get-users';
import { Button } from '@/components/ui/button';
import { UsersList } from '@/pages/use-query/components/users-list';
import { UsersMailList } from '@/pages/use-query/components/users-mail-list';

export const Users = () => {
  const [refetchCount, setRefetchCount] = useState(0);
  const { isLoading, error, refetch, reset } = useQuery('users', getUsers);

  const [showUserComponent, setShowUserComponent] = useState(true);
  const [showUserMailComponent, setShowUserMailComponent] = useState(false);

  const handleRefetch = () => {
    setRefetchCount((count) => count + 1);
    refetch();
  };

  return (
    <div className='flex flex-col gap-4'>
      <h1 className='text-2xl'>useQuery hook</h1>
      <div className='flex gap-4 items-center'>
        <p>Refetch: {refetchCount}</p>
        <p>|</p>
        <p>Loading: {isLoading ? 'true' : 'false'}</p>
        <p>|</p>
        <p>Error: {error ? error : 'none'}</p>
      </div>
      <div className='flex gap-2'>
        <Button onClick={handleRefetch}>Refetch</Button>
        <Button onClick={() => reset()}>Reset</Button>
        <Button onClick={() => setShowUserComponent((prev) => !prev)}>
          Toggle Users
        </Button>
        <Button onClick={() => setShowUserMailComponent((prev) => !prev)}>
          Toggle Users Mail
        </Button>
      </div>

      <div className='grid grid-cols-2 gap-4'>
        {showUserComponent && <UsersList />}
        {showUserMailComponent && <UsersMailList />}
      </div>
    </div>
  );
};
