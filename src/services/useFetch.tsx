
const useFetch = async (type, data = []) => {
	var response = ""
	var error = ""

  var formData = new FormData();
  formData.append('action', type);
  formData.append('name', data[0])
  formData.append('email', data[1])


  const request = await fetch("http://localhost/api/", {
    	method: "POST",
    	body: formData
    })
      .then(res => {
        if (!res.ok) {
          throw new Error("Recurso não encontrado")
        }
        //console.log(res)
        return res.json()
      })
      .catch(err => {
        //console.log(err)
        return err
      })


	return request;
}

export default useFetch