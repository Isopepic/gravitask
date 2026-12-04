/* Author : Norah Njonjo */


    function apiPost(url, data, ok, fail) {

    fetch(url, {
        method: "POST",
        body: new URLSearchParams(data)
    })
    .then(function(response) {
        return response.json().then(function(result) {
            if (!response.ok) {
                throw new Error(result.error || "Request failed");
            }
            return result;
        });
    })
    .then(function(result) {
        ok(result);
    })
    .catch(function(error) {
        fail(error);
    });
}