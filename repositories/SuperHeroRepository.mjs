
import SuperHero from '../models/SuperHero.mjs';
import IRepository from './IRepository.mjs';

class SuperHeroRepository extends IRepository {

    //Sprint2 - TP3
     async obtenerPorId(id) {
        return await SuperHero.findById(id);
    }

    async buscarPorAtributo(atributo, valor) {
        return await SuperHero.find({ [atributo]: valor });
    }

    async obtenerMayoresDe30() {
        return await SuperHero.find({ 'edad': { $gt: 30 } });
    }


    ////Sprint3 - TP1
    async obtenerTodos() {
        return await SuperHero.find({});
    }

    async crearSuperHeroe(data){
        return await SuperHero.create(data);
    }

    async actualizarSuperheroe(id,data){
        return await SuperHero.findByIdAndUpdate(id,data, {new:true});
    }

    async eliminarSuperheroe(id){
        return await SuperHero.findByIdAndDelete(id);
    }

    async eliminarSuperheroeNombre(nombre){
        return await SuperHero.findByIdAndDelete({nombreSuperheroe: nombre});
    }
}

export default new SuperHeroRepository();