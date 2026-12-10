import './to-do-form.style.css';
import { TextInput } from '../TextInput';
import { SaveButton } from '../SaveButton';

export function ToDoForm({ onSubmit }) {
  
  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const item = formData.get('item');

    if (onSubmit) {
      onSubmit(item);
    }

    event.target.reset(); // Reset the form after submission
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <TextInput name="item" placeholder="Digite o item que deseja adicionar" />
      <SaveButton type="submit">Salvar item</SaveButton>
    </form>
  );
}
