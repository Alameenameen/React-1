
function PersonList(){
   const people = [
    { id: 1, name: "Amal", age: 22 },
    { id: 2, name: "Zara", age: 24 },
    { id: 3, name: "Ravi", age: 21 }
  ];


  return (
    <div>
        <h2>People Info</h2>
        {people.map((person)=>(
        <p key = {person.id}>
            {person.name} is {person.age} years old.
        </p>
        ))}
    </div>
  )
}

export default PersonList;