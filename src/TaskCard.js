function TaskCard(props) {
  return (
    <div className="TaskCard">
      <h2>{props.title}</h2>
      <p>{props.description}</p>
      <button onClick={props.onComplete}>Mark as Completed</button>
    </div>
  );
}   
export default TaskCard;    