"use client";

type ChuckNorrisProps = {
  token: string;
  onLogout: () => void;
};

export default function ChuckNorris({ token, onLogout }: ChuckNorrisProps) {
  return (
    <div>
      <h1>Chuck Norris Component Coming Next</h1>
      <p>Token: {token}</p>
      <button onClick={onLogout}>Logout</button>
    </div>
  );
}