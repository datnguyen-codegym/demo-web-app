import user_data from "./resource/database/client.json" with { type: "json" };
import user_data1 from "./resource/database/client.json" with { type: "json" };

// let userRepo = [...user_data];
// let userRepo1 = [...user_data1];
// let userTableBodyHtml = document.getElementById("userList");
//
// function renderUserList(userRepo) {
//
//     let content = "";
//     for (let i = 0; i < userRepo.length; i++) {
//         let currentUser = userRepo[i];
//         let currentContent =
//             "<tr>\n" +
//             "        <td>" + currentUser.id + "</td>\n" +
//             "        <td>" + currentUser.name + "</td>\n" +
//             "        <td>" + currentUser.birthYear + "</td>\n" +
//             "        <td>" + currentUser.province + "</td>\n" +
//             "        <td>" + currentUser.city + "</td>\n" +
//             "        <td><button onclick='deleteUser(event.currentTarget.parentNode.parentNode)'>Delete</button></td>\n" +
//             "</tr>";
//         content += currentContent;
//     }
//     userTableBodyHtml.innerHTML = content;
// }
//
// function debounce(fn, delay) {
//     let timeout; // biến lưu timer
//
//     return function (...args) {
//         clearTimeout(timeout); // huỷ lần trước
//
//         timeout = setTimeout(() => {
//             fn.apply(this, args); // gọi function gốc
//         }, delay);
//     };
// }
//
// const debounceSearch = debounce((keyword) => {
//     searchUser(keyword);
// }, 500);
//
// function removeVietnameseTones(str) {
//     let rs =  str
//         .normalize("NFD")// tách dấu ra khỏi chữ
//         .replace(/[\u0300-\u036f]/g, "") // xoá dấu toàn bộ
//         // .replace(/\u0300|\u0301|\u0303|\u0309|\u0323/g, "") chỉ xoá sắc huyền hỏi ngã nặng
//         .replace(/đ/g, "d")
//         .replace(/Đ/g, "D")
//         .toLowerCase();
//     return rs;
// }
//
// document.getElementById("searchUser")
//     .addEventListener("input", (e) => {
//         debounceSearch(e.target.value);
//     });
//
// function searchUser(keyword) {
//     let matchingUsers = userRepo.filter(
//         user => {
//             return user.name.includes(keyword) || removeVietnameseTones(user.name).includes(keyword) ||
//                 user.province.includes(keyword) || removeVietnameseTones(user.province).includes(keyword) ||
//                     user.city.includes(keyword) || removeVietnameseTones(user.city).includes(keyword)
//         }
//     );
//
//     renderUserList(matchingUsers);
// }
//
// function deleteUser(eventTarget) {
//     let currentId = eventTarget.firstElementChild.innerHTML;
//     let currentIndex = userRepo.findIndex(user => user.id === currentId);
//     userRepo.splice(currentIndex, 1);
//
//     userTableBodyHtml.removeChild(eventTarget);
// }
//
// function addUser() {
//     let userName = prompt("Enter username");
//     userRepo.push(
//         {
//             "username": userName,
//             "password": "123456"
//         }
//     )
//     renderUserList(userRepo);
// }
//
// const filterUser2 = (findUser) => {
//     const predicate = (field, input) => field == null || input == null || field.toLowerCase().includes(input.toLowerCase);
//     let matchingUsers = userRepo.filter(user =>
//
//         predicate.apply(user.id, findUser.id) ||
//         predicate.apply(user.name, findUser.name) ||
//         predicate.apply(user.birthYear, findUser.birthYear) ||
//         predicate.apply(user.province, findUser.province) ||
//         predicate.apply(user.city, findUser.city)
//
//     );
//     renderUserList(matchingUsers);
// }
//
// // tạo debounce 1 lần duy nhất
// const handleFilter = debounce(filterUser2, 500);
//
// // gọi lại
// const filterUser = (field, value) => {
//     const findUser = initFindUserRequest(field, value);
//     handleFilter(findUser);
// }
//
// const initFindUserRequest = (field, value) => {
//     return {
//         id: field === 'id' ? value : undefined,
//         name: field === 'name' ? value : undefined,
//         birthYear: field === 'birthYear' ? value : undefined,
//         province: field === 'province' ? value : undefined,
//         city: field === 'city' ? value : undefined,
//     }
// }
//
//
// window.deleteUser = deleteUser;
// window.addUser = addUser;
// window.deleteUser = deleteUser;
// window.filterUser = filterUser;
// renderUserList(userRepo);


class Render{
    #repo;
    #tableDom;
    #dataRender;
    constructor(tableBodyId, repo) {
        this.#tableDom = document.getElementById(tableBodyId);
        if (repo instanceof UserData) {
            this.#repo = repo;
            this.#dataRender = repo.findAll();
        }
    }

    render() {
        this.#tableDom.innerHTML = this.#dataRender.map(
            user => new RowTable(user).html
        ).join("\n");
    }

    delete(id) {
        if (this.#repo instanceof UserData) {
            this.#repo.deleteById(id);
        }
    }


}

class RowTable{
    #html;

    constructor(user) {
        this.#fromData(user);
    }

    #fromData(user) {
        if (user instanceof User) {
            this.#html = "<tr>\n" +
                "        <td>" + user.id + "</td>\n" +
                "        <td>" + user.name + "</td>\n" +
                "        <td>" + user.birthYear + "</td>\n" +
                "        <td>" + user.province + "</td>\n" +
                "        <td>" + user.city + "</td>\n" +
                "        <td><button onclick=deleteUser(" + user.id  + ")> Delete </button></td>\n" +
                "</tr>";
        } else {
            console.log("invalid data")
        }
    }

    get html() {
        return this.#html;
    }
}

class User{
    #id;
    #name;
    #birthYear;
    province;
    city;

    constructor(id, name, birthYear, province, city) {
        this.#id = id;
        this.#name = name;
        this.#birthYear = birthYear;
        this.province = province;
        this.city = city;
    }

    get id() {
        return this.#id;
    }

    get name() {
        return this.#name;
    }

    get birthYear() {
        return this.#birthYear;
    }


}

class UserData {
    #repo = [];

    constructor(repo) {
        this.#repo = repo.map(data => new User(data.id, data.name, data.birthYear, data.province, data.city));
    }

    deleteById(id) {
        let index = this.#repo.map(user => user.id)
            .indexOf(id);
        this.#repo.splice(index, 1);
        return this.#repo;
    };

    updateUser(user) {
        if (user.id === undefined) {
            console.log(`User id must be an positive integer`);
            return;
        }
        let userData = this.findById(user.id);
        if (!userData) {
            console.log(`User id ${user.id} not found.`);
            return;
        }

        userData.province = user.province;
        userData.city = user.city;
    }

    addUser(user) {
        if (!this.#checkExistedId(user.id)) {
            this.#repo.push(user);
        } else {
            console.log("ID existed");
        }
        return this.#repo;
    }

    #checkExistedId(id) {
        return this.#repo.some(user => user.id === id);
    }

    findUserByName(name) {
        return this.#repo.find(user => user.name().contain(name));
    }

    findById(id) {
        return this.#repo.find(user => user.id === id);
    }

    findAll() {
        return [...this.#repo];
    }
}

let repo = new UserData(user_data);
// let repo1 = new UserData(userRepo1);
let render = new Render("userList", repo);
// let render1 = new Render("userList1", repo1);



// render1.render();
render.render();

