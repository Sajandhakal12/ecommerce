var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
// db.collection.update(filter, update, { upsert: true });
const mongoose = require('mongoose');
const glob = require('glob');
const config = require('../config/config');
const seed = () => __awaiter(this, void 0, void 0, function* () {
    glob(`${__dirname}/**/*.seed.js`, { nodir: true }, (err, files) => __awaiter(this, void 0, void 0, function* () {
        for (let index = 0; index < files.length; index++) {
            const file = files[index];
            const fileContent = require(file);
            const modelName = file.toString().replace(__dirname, '').replace('.seed.', '.model.');
            const model = require(`../models${modelName}`);
            if (model) {
                yield model.insertMany(fileContent);
            }
            if (files.length - 1 === index)
                mongoose.connection.close();
        }
    }));
});
const fresh = () => __awaiter(this, void 0, void 0, function* () {
    const collections = yield mongoose.connection.db.collections();
    for (const collection of collections) {
        yield collection.drop();
    }
    seed();
});
const tableSpecific = (arg) => __awaiter(this, void 0, void 0, function* () {
    const model = require(`../models/${arg}.model`);
    if (!model) {
        return;
    }
    const seedingFile = require(`./${arg}.seed`);
    yield model.insertMany(seedingFile);
});
function seeder() {
    return __awaiter(this, arguments, void 0, function* (type = 'seed', arg) {
        yield mongoose.connect(config.mongoose.url, config.mongoose.options);
        console.log('Connected to MongoDB');
        switch (type) {
            case 'seed':
                yield seed();
                break;
            case 'fresh':
                yield fresh();
                break;
            case 'table':
                yield tableSpecific(arg);
                break;
            default:
                break;
        }
    });
}
const arg = process.argv[2];
seeder(!arg ? 'seed' : arg.startsWith('--') ? 'fresh' : 'table', arg)
    .then(() => {
    console.log('done');
})
    .catch((err) => {
    console.log(err);
});
//# sourceMappingURL=seeder.js.map