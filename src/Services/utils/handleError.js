export default function ({ message, data, success }) {
  return Promise.reject({ message, data, success })
}
