type Props = {
  hobbies?: string[];
};

function Description({ hobbies }: Readonly<Props>) {
  return (
    <ul>
      {hobbies?.map((hobby) => <li key={hobby}>{hobby}</li>) ?? (
        <li>Unknown</li>
      )}
    </ul>
  );
}

export default Description;
