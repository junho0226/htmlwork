//querySelector는 아이디, 클래스, 태그를 선책할 수 있지만 처음 태그만 선택된다.
        /*
        document.querySelector("header li");
        console.log(lis);
        */

        //querySelectorAll은 한개 이사으이 모든 태그를 배열로 리턴하는 함수
        lis=document.querySelectorAll("header li");
        console.log(lis);
        lis.forEach(element => {
            console.log(element.textContent)
        });

        //이벤트 등록
        lis.forEach(element => {
            element.addEventListener("click", function(e){
                console.log(element.textContent);
                console.log(e.target.textContent)
                
                //내가 할 사항(
                // li를 클릭할 때
                // -> textContent를 확인하고 
                // -> textContent값에 대한 페이지를 변수에 저장("홈"이면 page="main.html")
                // -> ajax통신을 이용하여 textContent의 값과 일치하는 페이지를 확인하고 로드한 후
                // -> reponseText의 결과값을 main태그의 공간에 해당값을 삽입한다
                // .) const main=document.getElementById("main"),
                // main.innerHTML=responseText;
                // 추후 확인사항) bootstrap cdn라이브러리를 index.html



                page = "";

                if(element.textContent == "홈"){
                    page = "main.html";
                }else if(element.textContent == "로그인"){
                    page = "login.html";
                }else if(element.textContent == "회원가입"){
                    page = "member.html";
                }else if(element.textContent == "게시판"){
                    page = "board.html";
                }

                const xhttp = new XMLHttpRequest();
                xhttp.open("get", "/js/" + page);
            
                xhttp.send();
                xhttp.onreadystatechange = function(){
                    //수신했을 때 처리
                const main = document.getElementById("main")
                main.innerHTML=xhttp.responseText;
                //document.getElementById("main").innerHTML = xhttp.rsponseText;
                }
            });
        });

function sendQuestion(){
        // alert("test");
        const result=document.getElementById("result");
        const question=document.getElementById("question");
        //<textarea> </textarea>는 태그가 열고 닫음에도 불구하고 value를 사용한다.
        if (question.value.trim() !== ""){
            //alert("내용이 있을까");

        const body = {"model": "k-exaone_v2.5",
        "messages": [{"role": "system","content":"당신은 간결하고 정확하게 답변하는 기술 어시스턴트입니다. 답변시 한글로 답변"},
        {"role": "user","content": `${question.value.trim()} 100자 이내 답변`}],
        "max_tokens": 2048,
        "temperature": 0.7
        };

        apikey = "sk-_Ao7PF16XuilKxu-5DMg1PU52qOYSRPtEZ-jI0pzC_c";
        xhttp = new XMLHttpRequest();
        xhttp.open("post", "http://127.0.0.1:3000/api/chat", true); //proxy 서버에 접속
        xhttp.setRequestHeader("Authorization", `Bearer ${apikey}`);
        xhttp.setRequestHeader("Content-Type", "application/json");
        xhttp.send(JSON.stringify(body));
        xhttp.onload = function(){
            obj = JSON.parse(xhttp.responseText);
        //    result.innerText = obj.choices[0]["message"]["content"].trim();
        result.textContent = obj.choices[0]["message"]["content"].trim();
        }
        }else{
            alert("내용이 없을까");
            question.focus();
            return;
        }
        
}