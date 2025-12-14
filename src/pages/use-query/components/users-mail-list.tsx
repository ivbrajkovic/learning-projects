import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { getUsers } from '@/dal/get-users';
import { useQuery } from '@/pages/use-query/hooks/use-query';

export const UsersMailList = () => {
  const { isLoading, error, data } = useQuery('users', getUsers);
  return (
    <Card className='col-start-2 col-end-2'>
      <CardHeader>
        <CardTitle>Users Mail List Component</CardTitle>
        <CardDescription>
          {isLoading && <p>Fetching data...</p>}
          {error && <p>{error}</p>}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {data && (
          <ul>
            {data.map((user) => (
              <li key={user.id}>{user.email}</li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
};
