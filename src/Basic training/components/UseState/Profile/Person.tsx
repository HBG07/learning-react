type Props = {
  name?: string;
  age?: number;
};

function Person({ name, age }: Readonly<Props>) {
  return (
    <div>
      <h2>Name: {name ?? "Unknown"}</h2>
      <h3>Age: {age ?? 10}</h3>
      <h4>Do you can drive?: {age && age > 18 ? "Yes" : "No"}</h4>
    </div>
  );
}

export default Person;
