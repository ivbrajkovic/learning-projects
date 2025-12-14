import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { getUsers } from '@/dal/get-users';
import { useQuery } from '@/pages/use-query/hooks/use-query';

export const UsersList = () => {
  const { isLoading, error, data } = useQuery('users', getUsers);

  return (
    <Card>
      <CardHeader>
        <CardTitle>User List Component</CardTitle>
        <CardDescription>
          {isLoading && <p>Fetching data...</p>}
          {error && <p>{error}</p>}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {data && (
          <ul>
            {data.map((user) => (
              <li key={user.id}>{user.name}</li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
};
