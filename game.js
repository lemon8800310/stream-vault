const params =
new URLSearchParams(window.location.search);

const gameId =
params.get("id");

const files = [
    "data/A.json",
    "data/F.json",
    "data/N.json",
    "data/P.json",
    "data/S.json",
    "data/し.json",
    "data/そ.json",
    "data/に.json",
    "data/ほ.json"

];

Promise.all(
    files.map(file =>
        fetch(file).then(res => res.json())
    )
)
.then(dataArrays => {

    const data = dataArrays.flat();

    const game =
    data.find(g => g.id === gameId);

    if (!game) return;

    document.getElementById("gameTitle")
        .textContent = game.title;

    document.getElementById("publisher")
        .textContent = game.publisher;

    document.getElementById("genre")
        .textContent = game.genre;

    document.getElementById("releaseDate")
        .textContent =
        game.releaseDate.replaceAll("-", "/");

    document.getElementById("platform")
        .textContent = game.platform;

    const streaming =
        document.getElementById("streaming");

    if(game.streaming === "可"){
        streaming.textContent = "✅ 可";
        streaming.className = "allowed";
    }
    else if(game.streaming === "条件付き"){
        streaming.textContent = "⚠️ 条件付き";
        streaming.className = "caution";
    }
    else{
        streaming.textContent = "❌ 不可";
        streaming.className = "forbidden";
    }
    const monetization =
        document.getElementById("monetization");

    switch(game.monetization) {

    case "可":
        monetization.textContent = "✅ 可";
        monetization.className = "allowed";
        break;

    case "条件付き":
        monetization.textContent = "⚠️ 条件付き";
        monetization.className = "caution";
        break;

    case "条件付き":
        monetization.textContent = "❌ 不可";
        monetization.className = "forbidden";
        break;

    default:
        membersOnlyEl.textContent = "❓ 不明";
        membersOnlyEl.className = "status-unknown";
    }
    const membersOnlyEl = 
        document.getElementById("membersOnly");

        switch(game.membersOnly) {
    case "可":
        membersOnlyEl.textContent = "✅ 可";
        membersOnlyEl.className = "status-ok";
        break;

    case "条件付き":
        membersOnlyEl.textContent = "⚠️ 条件付き";
        membersOnlyEl.className = "status-warning";
        break;

    case "不可":
        membersOnlyEl.textContent = "❌ 不可";
        membersOnlyEl.className = "status-ng";
        break;

    default:
        membersOnlyEl.textContent = "❓ 不明";
        membersOnlyEl.className = "status-unknown";
    }
    document.getElementById("membersOnlyNote").textContent =
        game.membersOnlyNote || "特記事項なし";

    const application =
        document.getElementById("application");

    if(game.application === "不要"){
        application.textContent = "✅ 不要";
        application.className = "allowed";
    }
    else if(game.application === "必要"){
        application.textContent = "📝 必要";
        application.className = "caution";
    }
    else{
        application.textContent = "❓ 要確認";
    }
    document.getElementById("gameImage")
        .src = game.image;

    document.getElementById("description")
        .textContent = game.description.join("\n");

    const officialLink =
    document.getElementById("officialSiteLink");

    if(game.officialSite){
        officialLink.href =
            game.officialSite;
    }else{
        officialLink.style.display =
            "none";
    }
    const guidelineLink =
    document.getElementById("guidelineLink");

    if(game.guidelineUrl){
        guidelineLink.href =
            game.guidelineUrl;
    }else{
        guidelineLink.style.display =
            "none";
    }
    

    const membersList =
    document.getElementById("membersList");

    membersList.innerHTML = "";

    game.members.forEach(member => {

        membersList.innerHTML +=
        `<li>${member}</li>`;

    });

    document.getElementById("lastChecked")
        .textContent =
        game.lastChecked
            ? game.lastChecked.replaceAll("-", "/")
            : "未確認";

});