import type { TaskArg } from '../pages/use-query/hooks/use-query';
import { fetchJson } from '../libs/fetch-json';
import type { User } from './types';

const url = 'https://jsonplaceholder.typicode.com/users';

export const getUsers = ({ signal }: TaskArg) =>
  fetchJson<User[]>(url, { signal });
