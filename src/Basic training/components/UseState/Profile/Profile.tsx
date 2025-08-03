import Description from "./Description";
import Person from "./Person";

type Props = {
  name?: string;
  age?:number;
  hobbies?: string[];
};

function Profile({ name, age, hobbies }: Readonly<Props>) {
  return (
    <div>
      <Person name={name} age={age} />
      <Description hobbies={hobbies} />
    </div>
  );
}

export default Profile;
