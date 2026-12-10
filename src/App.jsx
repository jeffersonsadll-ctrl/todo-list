import { ChecklistsWrapper } from "./components/ChecklistsWrapper"
import Dialog from "./components/Dialog"
import { Container } from "./components/Container"
import { FabButton } from "./components/FabButton"
import { Footer } from "./components/Footer"
import { Header } from "./components/Header"
import { Heading } from "./components/Heading"
import { IconPlus, IconSchool } from "./components/icons"
import { SubHeading } from "./components/SubHeading"
import { ToDoItem } from "./components/ToDoItem"
import { ToDoList } from "./components/ToDoList"
import { useState } from "react"
import { ToDoForm } from "./components/ToDoForm"

const todos = [
  {
    id: 1,
    description: "JSX e componentes",
    completed: false,
    createdAt: "2022-10-31"
  },
  {
    id: 2,
    description: "Props, state e hooks",
    completed: false,
    createdAt: "2022-10-31"
  },
  {
    id: 3,
    description: "Ciclo de vida dos componentes",
    completed: false,
    createdAt: "2022-10-31"
  },
  {
    id: 4,
    description: "Testes unitários com Jest",
    completed: false,
    createdAt: "2022-10-31"
  },
  {
    id: 5,
    description: "Controle de inputs e formulários controlados",
    completed: true,
    createdAt: "2022-10-31"
  },
  {
    id: 6,
    description: "Rotas dinâmicas",
    completed: true,
    createdAt: "2022-10-31"
  }
]

function App() {

  const [stateDialog, setStateDialog] = useState();
  const [listTodos, setListTodos] = useState(todos);

  function toogleStateDialog() {
    setStateDialog(!stateDialog);
    console.log("Dialog state:", !stateDialog);
  }

  function addItem(description) {
    console.log('New item description:', description);
    setListTodos(prev => [...prev, { id: prev.length + 1, description, completed: false, createdAt: new Date().toISOString().split('T')[0] }]);
    toogleStateDialog();
  }

  function toogleItemCompletion(item) {
    setListTodos(prevListTodos => prevListTodos.map(plt => {
      if( plt.id === item.id) {
        return {
          ...plt,
          completed: !plt.completed
        }
      }
      return plt;
    }))
  }

  function removeItem(item) {
    setListTodos(prevListTodos => prevListTodos.filter(plt => plt.id !== item.id));
  }

  return (
    <main>
      <Container>   
        <Header>
          <Heading>
            <IconSchool /> Plano de estudos
          </Heading>
        </Header>
        <ChecklistsWrapper>
          <SubHeading>Para estudar</SubHeading>
          <ToDoList>
            {listTodos.filter(t => !t.completed).map(function (t) {
              return <ToDoItem key={t.id} item={t} onToggleCompletion={toogleItemCompletion} onRemove={removeItem} />
            })}
          </ToDoList>
          <SubHeading>Concluído</SubHeading>
          <ToDoList>
            {listTodos.filter(t => t.completed).map(function (t) {
              return <ToDoItem key={t.id} item={t} onToggleCompletion={toogleItemCompletion} onRemove={removeItem} />
            })}
          </ToDoList>
          <Footer>
            <Dialog isOpen={stateDialog} onClose={toogleStateDialog}>
             <ToDoForm onSubmit={addItem} />
            </Dialog>
            <FabButton onClick={toogleStateDialog}>
              <IconPlus />
            </FabButton>
          </Footer>
        </ChecklistsWrapper>
      </Container>
    </main>
  )
}

export default App
