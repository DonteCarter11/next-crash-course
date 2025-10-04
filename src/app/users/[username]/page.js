'use client'

import { useParams } from 'next/navigation';

export default function User() {
  const params = useParams();
  const { username } = params;
  return <h1>This is user: {username}</h1>;
}