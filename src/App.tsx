import { useState, useEffect, useRef, useMemo, useCallback } from 'react'

export default function App() {


  // USEREF -------------------------------------------------
  const inputRef = useRef<HTMLInputElement>(null);
  const firstRender = useRef(true);
  // USESTATE -----------------------------------------------
  const [inputTarefa, setInputTarefa] = useState("");
  const [tasks,setTasks] = useState<string[]>([])

  const [editTask, setEditTask] = useState({
    enable: false,
    tasks: ''
  })


  // USEEFFECT -----------------------------------------------
  // o useEffect basicamente realiza algo quando um componente é recarregado, neste caso a página inteira
  useEffect(() => {
    const tarefasSalvas = localStorage.getItem("@cursoreact") //busca os itens da lista no localstorage

    if(tarefasSalvas){
      setTasks(JSON.parse(tarefasSalvas)); //converte o localstorage que está em string novamente para array
    }
  }, [])

  useEffect(()=> {
    if(firstRender.current){ // se for a primeira renderização, altera o valor para falso
      firstRender.current = false;
      return;
    }
    localStorage.setItem("@cursoreact", JSON.stringify(tasks)) // toda vez que houver alteração nas tasks, o useEffect vai ativar e salvar os itens
  }, [tasks]) // se as tasks forem chamadas novamente o firstrender será falso e irá salvar no localstorage e não irá apagar quando atualizar a pagina

  // FUNCTIONS -----------------------------------------------

  const handleRegister = useCallback(() => {
    if(!inputTarefa){ //se o campo estiver vazio dá um alerta
      alert("Preencha o campo!")
    }

    if(editTask.enable){
      handleSaveEdit();
      return
    }
    setTasks(tarefas => [...tarefas, inputTarefa]) //pega o que está na lista e adiciona mais o que entrou
    setInputTarefa("")
  }, [inputTarefa, tasks])

          //!!! NOTE QUE O  useCallback está fazendo a mesma coisa que a função comentada
          //porém, faz com que evite dela ser renderizada desnecessáriamente ao realizar
          // outras ações

  /* function handleRegister(){
    if(!inputTarefa){ //se o campo estiver vazio dá um alerta
      alert("Preencha o campo!")
    }

    if(editTask.enable){
      handleSaveEdit();
      return
    }
    setTasks(tarefas => [...tarefas, inputTarefa]) //pega o que está na lista e adiciona mais o que entrou
    setInputTarefa("")
    //localStorage.setItem("@cursoreact", JSON.stringify([...tasks, inputTarefa])) // salva no localstorage convertendo o array em string pois só é salvo no storage em string
  } */

  function handleDelete(item: string){
    const removeTask = tasks.filter(task => task !== item) //percorre a lista e o que não for o item selecionado passa para o próximo até achar e deletar
    setTasks(removeTask) //indica que o que sobrou da lista se torna a lista nova
    //localStorage.setItem("@cursoreact", JSON.stringify(removeTask)) // salva no localstorage a remoção convertendo o array em string pois só é salvo no storage em string

  }

  function handleEdit(item: string){

    inputRef.current?.focus()
    
    setInputTarefa(item)
    setEditTask({
      enable: true,
      tasks: item
    })
  }

  function handleSaveEdit(){
    const findIndexTask = tasks.findIndex(task => task === editTask.tasks)
    const allTasks = [...tasks]; //clona o array para a variavel allTasks

    allTasks[findIndexTask] = inputTarefa; //troca o item selecionado pelo o que foi colocado no input
    setTasks(allTasks);

    setEditTask({
      enable: false, //volta a edição para falso novamente, pois terminou a edição
      tasks: ''
    })
    setInputTarefa("")
    //localStorage.setItem("@cursoreact", JSON.stringify(allTasks)) // salva no localstorage a edição convertendo o array em string pois só é salvo no storage em string
  }

  //USEMEMO -------------------------------------------------
  //useMemo é usado para memorizar calculos e valores
  const totalTarefas = useMemo(() => {
    return tasks.length; // toda vez que houver mudanças nas tasks o useMemo irá contar novamente quantas tasks tem
  }, [tasks])

  // CORPO ---------------------------------------------------
    return (
      <div>
        <h1>Treinamento em Listas</h1>
        <input
          placeholder="Digite o nome da tarefa"
          value={inputTarefa}
          onChange={ (e) => setInputTarefa(e.target.value)}
          ref={inputRef}
        /> 

        <button 
        onClick={handleRegister}>
        {editTask.enable ? "Atualizar Tarefa" : "Adicionar Tarefa"} {/*se a edição estiver ativada muda o nome do botão, se não o nome é outro */}
        </button> 

        <hr/>

        <strong>Você tem {totalTarefas} tarefas!</strong>
        <br/><br/>

        {tasks.map( (item, index) => (
          <section key={item}>
            <span>{item}</span>
            <button onClick={ () => handleEdit(item)}>Editar</button>
            <button onClick={ () => handleDelete(item)}>excluir</button>
          </section>
        ) )}

      </div>
    );
}